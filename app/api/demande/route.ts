import { createHmac } from "crypto";
import { NextResponse } from "next/server";

/**
 * Demande de diagnostic déposée par un élève (ou son parent).
 *
 * ScopeArk ne garde AUCUNE donnée : ce serveur valide la demande, filtre les abus (champ piège,
 * limite de débit, Turnstile si configuré), puis la transmet au backend de Codalog, qui l'enregistre
 * pour l'administrateur. La requête est signée (HMAC) : le backend refuse tout appel qui ne vient
 * pas de ce serveur.
 *
 * Variables : CODALOG_API_URL, SCOPEARK_LEAD_SECRET (32 caractères minimum, identique côté Codalog),
 * et facultativement TURNSTILE_SECRET_KEY (+ NEXT_PUBLIC_TURNSTILE_SITE_KEY côté navigateur).
 */
export const runtime = "nodejs";
export const maxDuration = 60; // laisse le temps à Render de sortir de veille

const PAYS = ["TN", "CA", "FR"];
const CRENEAUX = ["matin", "apres-midi", "soir"];
const CANAUX = ["whatsapp", "appel"];
const JOURS_MAX = 45;

// ─── Limite de débit (mémoire de l'instance : freine un abus simple, sans base de données) ───
const FENETRE_MS = 60 * 60 * 1000;
const MAX_PAR_FENETRE = 8;
const hits = new Map<string, number[]>();

function tropDeDemandes(ip: string): boolean {
  const now = Date.now();
  const recents = (hits.get(ip) ?? []).filter((t) => now - t < FENETRE_MS);
  if (recents.length >= MAX_PAR_FENETRE) {
    hits.set(ip, recents);
    return true;
  }
  recents.push(now);
  hits.set(ip, recents);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < FENETRE_MS)) hits.delete(k);
  }
  return false;
}

function ipDe(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
}

// ─── Turnstile (anti-robot, gratuit) : ignoré tant que TURNSTILE_SECRET_KEY n'est pas défini ───
async function turnstileOk(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(10000),
    });
    const d = await r.json();
    return d.success === true;
  } catch {
    return false;
  }
}

// ─── Validation ───────────────────────────────────────────────────────────────
const texte = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function lire(body: Record<string, unknown>): { erreur: string } | { data: Record<string, unknown> } {
  const prenom = texte(body.prenom, 60);
  if (!prenom) return { erreur: "Le prénom est requis." };

  const brut = texte(body.tel, 30);
  const tel = (brut.startsWith("+") ? "+" : "") + brut.replace(/\D/g, "");
  if (!/^\+?[0-9]{8,15}$/.test(tel)) return { erreur: "Numéro de téléphone invalide." };

  if (body.consentement !== true) {
    return { erreur: "Vous devez accepter d'être recontacté pour envoyer la demande." };
  }

  const date = texte(body.dateSouhaitee, 10);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return { erreur: "Choisissez une date." };
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
  if (Number.isNaN(t) || t < Date.now() - 24 * 3600 * 1000 || t > Date.now() + JOURS_MAX * 24 * 3600 * 1000) {
    return { erreur: `Choisissez une date dans les ${JOURS_MAX} prochains jours.` };
  }

  const pays = texte(body.pays, 2);
  if (!PAYS.includes(pays)) return { erreur: "Choisissez votre pays." };

  const age = Number(body.ageEleve);

  return {
    data: {
      prenom,
      nom: texte(body.nom, 60) || undefined,
      tel,
      canalPrefere: CANAUX.includes(texte(body.canalPrefere, 10)) ? texte(body.canalPrefere, 10) : "whatsapp",
      numeroDuParent: body.numeroDuParent === true,
      pays,
      ageEleve: Number.isFinite(age) && age >= 5 && age <= 99 ? Math.round(age) : undefined,
      niveauSouhaite: texte(body.niveauSouhaite, 80) || undefined,
      dateSouhaitee: date,
      creneau: CRENEAUX.includes(texte(body.creneau, 12)) ? texte(body.creneau, 12) : "soir",
      commentaire: texte(body.commentaire, 500) || undefined,
      consentement: true,
    },
  };
}

// ─── Transmission signée à Codalog ────────────────────────────────────────────
function config() {
  const base = (process.env.CODALOG_API_URL ?? "").replace(/\/$/, "");
  const secret = process.env.SCOPEARK_LEAD_SECRET ?? "";
  return base && secret.length >= 32 ? { base, secret } : null;
}

async function envoyer(base: string, secret: string, payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  const ts = Date.now().toString();
  const sig = createHmac("sha256", secret).update(`${ts}.`).update(body).digest("hex");
  return fetch(`${base}/api/demandes-diagnostic`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-scopeark-timestamp": ts,
      "x-scopeark-signature": sig,
    },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(27000),
  });
}

export async function POST(req: Request) {
  const ip = ipDe(req);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Requête invalide." }, { status: 400 });
  }

  // Champ piège : invisible pour une personne, rempli par les robots. On répond « ok » sans rien faire.
  if (texte(body.website, 100)) return NextResponse.json({ ok: true });

  if (tropDeDemandes(ip)) {
    return NextResponse.json(
      { message: "Trop de demandes depuis cette connexion. Réessayez dans une heure." },
      { status: 429 },
    );
  }

  if (!(await turnstileOk(body.turnstileToken, ip))) {
    return NextResponse.json(
      { message: "Vérification anti-robot échouée. Rechargez la page et réessayez." },
      { status: 400 },
    );
  }

  const lu = lire(body);
  if ("erreur" in lu) return NextResponse.json({ message: lu.erreur }, { status: 400 });

  const cfg = config();
  if (!cfg) {
    console.error("Demande de diagnostic : CODALOG_API_URL ou SCOPEARK_LEAD_SECRET manquant.");
    return NextResponse.json(
      { message: "Le service de demande n'est pas encore disponible." },
      { status: 503 },
    );
  }

  // Deux tentatives : la première peut servir à réveiller le backend (Render en veille)
  for (let essai = 1; essai <= 2; essai++) {
    try {
      const res = await envoyer(cfg.base, cfg.secret, lu.data);
      if (res.ok) return NextResponse.json({ ok: true });
      if (res.status === 400) {
        const d = await res.json().catch(() => ({}));
        return NextResponse.json(
          { message: d.message ?? "Demande refusée." },
          { status: 400 },
        );
      }
      console.error(`Demande de diagnostic : Codalog a répondu ${res.status}`);
      break; // erreur serveur ou signature refusée : inutile de réessayer
    } catch (e) {
      console.error(`Demande de diagnostic : essai ${essai} sans réponse`, e);
    }
  }

  return NextResponse.json(
    { message: "Le service est momentanément indisponible. Réessayez dans quelques minutes." },
    { status: 502 },
  );
}

/** Réveille le backend Codalog (Render) quand l'élève ouvre le formulaire. Ne transmet rien. */
export async function GET() {
  const base = (process.env.CODALOG_API_URL ?? "").replace(/\/$/, "");
  if (!base) return NextResponse.json({ ok: false });
  try {
    await fetch(`${base}/api/demandes-diagnostic/ping`, {
      cache: "no-store",
      signal: AbortSignal.timeout(50000),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

type Pays = "TN" | "CA" | "FR";
type Canal = "whatsapp" | "appel";
type Creneau = "matin" | "apres-midi" | "soir";

const PAYS: { id: Pays; flag: string; nom: string; prefixe: string }[] = [
  { id: "TN", flag: "🇹🇳", nom: "Tunisie", prefixe: "+216" },
  { id: "CA", flag: "🇨🇦", nom: "Canada", prefixe: "+1" },
  { id: "FR", flag: "🇫🇷", nom: "France", prefixe: "+33" },
];

const CRENEAUX: { id: Creneau; label: string }[] = [
  { id: "matin", label: "Matin" },
  { id: "apres-midi", label: "Après-midi" },
  { id: "soir", label: "Soir" },
];

const CANAUX: { id: Canal; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "appel", label: "Appel téléphonique" },
];

const JOURS_MAX = 45;
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const iso = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

function libelleDate(s: string): string {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export default function DemandeForm() {
  const [prenom, setPrenom] = useState("");
  const [pays, setPays] = useState<Pays | null>(null);
  const [age, setAge] = useState("");
  const [niveau, setNiveau] = useState("");
  const [tel, setTel] = useState("");
  const [parent, setParent] = useState(false);
  const [canal, setCanal] = useState<Canal>("whatsapp");
  const [date, setDate] = useState("");
  const [creneau, setCreneau] = useState<Creneau>("soir");
  const [commentaire, setCommentaire] = useState("");
  const [consent, setConsent] = useState(false);
  const [piege, setPiege] = useState(""); // champ piège anti-robot
  const [tsToken, setTsToken] = useState("");

  const [bornes, setBornes] = useState<{ min: string; max: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [envoye, setEnvoye] = useState(false);

  const tsRef = useRef<HTMLDivElement>(null);
  const tsId = useRef<string | null>(null);

  // Dates proposées : de demain à +45 jours (calculées côté navigateur, fuseau de l'élève)
  useEffect(() => {
    const min = new Date();
    min.setDate(min.getDate() + 1);
    const max = new Date();
    max.setDate(max.getDate() + JOURS_MAX);
    setBornes({ min: iso(min), max: iso(max) });
  }, []);

  // Réveille le backend (hébergement gratuit en veille) pendant que l'élève remplit le formulaire
  useEffect(() => {
    fetch("/api/demande", { cache: "no-store" }).catch(() => {});
  }, []);

  // Anti-robot Turnstile (uniquement si une clé de site est configurée)
  useEffect(() => {
    if (!SITE_KEY) return;
    const monter = () => {
      if (!window.turnstile || !tsRef.current || tsId.current) return;
      tsId.current = window.turnstile.render(tsRef.current, {
        sitekey: SITE_KEY,
        callback: (t: string) => setTsToken(t),
        "expired-callback": () => setTsToken(""),
        "error-callback": () => setTsToken(""),
      });
    };
    if (window.turnstile) {
      monter();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = monter;
    document.head.appendChild(s);
  }, []);

  /** Pré-remplit l'indicatif du pays tant que le numéro est vide ou n'est qu'un indicatif. */
  function choisirPays(p: Pays) {
    setPays(p);
    const prefixes = PAYS.map((x) => x.prefixe);
    if (tel === "" || prefixes.includes(tel)) {
      setTel(PAYS.find((x) => x.id === p)!.prefixe);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!prenom.trim()) return setError("Indiquez le prénom de l'élève.");
    if (!pays) return setError("Choisissez le pays.");
    const chiffres = tel.replace(/\D/g, "");
    if (chiffres.length < 8 || chiffres.length > 15) {
      return setError("Numéro invalide : vérifiez-le (avec l'indicatif du pays, par exemple +216…).");
    }
    if (!date) return setError("Choisissez une date.");
    if (!consent) return setError("Cochez la case pour accepter d'être recontacté.");
    if (SITE_KEY && !tsToken) return setError("Validez la vérification anti-robot, puis réessayez.");

    setBusy(true);
    try {
      const res = await fetch("/api/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom: prenom.trim(),
          pays,
          ageEleve: age ? Number(age) : undefined,
          niveauSouhaite: niveau.trim() || undefined,
          tel: tel.trim(),
          numeroDuParent: parent,
          canalPrefere: canal,
          dateSouhaitee: date,
          creneau,
          commentaire: commentaire.trim() || undefined,
          consentement: consent,
          website: piege,
          turnstileToken: tsToken || undefined,
        }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(d.message ?? "Une erreur est survenue. Réessayez.");
        if (SITE_KEY && window.turnstile) {
          window.turnstile.reset(tsId.current ?? undefined);
          setTsToken("");
        }
        return;
      }
      setEnvoye(true);
    } catch {
      setError("Connexion impossible. Vérifiez votre connexion internet et réessayez.");
    } finally {
      setBusy(false);
    }
  }

  if (envoye) {
    return (
      <main className="page narrow success">
        <div className="tick" aria-hidden="true">
          ✓
        </div>
        <h1>Demande envoyée</h1>
        <div className="subtitle">
          Merci {prenom.trim()}. Nous vous contactons {canal === "whatsapp" ? "sur WhatsApp" : "par téléphone"}{" "}
          au <strong>{tel.trim()}</strong> pour confirmer le rendez-vous.
        </div>
        <div className="note" style={{ textAlign: "left" }}>
          Date souhaitée : <strong>{libelleDate(date)}</strong> ({CRENEAUX.find((c) => c.id === creneau)?.label.toLowerCase()}).
          La date n'est confirmée qu'après notre appel. Le diagnostic se déroule en direct, avec un professeur.
        </div>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn-link primary">
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page narrow">
      <h1>Demander un diagnostic de mathématiques</h1>
      <div className="subtitle">
        Dites-nous quand vous êtes disponible : nous vous appelons pour fixer le rendez-vous avec un
        professeur.
      </div>

      <form onSubmit={submit} noValidate>
        {/* Champ piège : ne pas remplir */}
        <div className="hp" aria-hidden="true">
          <label>
            Site web
            <input type="text" tabIndex={-1} autoComplete="off" value={piege} onChange={(e) => setPiege(e.target.value)} />
          </label>
        </div>

        <label className="field">
          Prénom de l'élève
          <input
            type="text"
            value={prenom}
            maxLength={60}
            autoComplete="given-name"
            onChange={(e) => setPrenom(e.target.value)}
          />
        </label>

        <div className="field">
          Pays
          <div className="country-grid">
            {PAYS.map((p) => (
              <button
                type="button"
                key={p.id}
                className={`country${pays === p.id ? " selected" : ""}`}
                aria-pressed={pays === p.id}
                onClick={() => choisirPays(p.id)}
              >
                <span className="country-flag" aria-hidden="true">
                  {p.flag}
                </span>
                <span className="country-name">{p.nom}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <label className="field">
            Âge de l'élève
            <input
              type="number"
              inputMode="numeric"
              min={8}
              max={25}
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
          <label className="field">
            Niveau (facultatif)
            <input
              type="text"
              value={niveau}
              maxLength={80}
              placeholder="Ex. 3ème année secondaire"
              onChange={(e) => setNiveau(e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          Numéro WhatsApp ou mobile
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={tel}
            placeholder="+216 20 123 456"
            onChange={(e) => setTel(e.target.value)}
          />
          <span className="field-hint">Avec l'indicatif du pays. Pour un mineur, indiquez le numéro d'un parent.</span>
        </label>

        <label className="check">
          <input type="checkbox" checked={parent} onChange={(e) => setParent(e.target.checked)} />
          <span>C'est le numéro d'un parent ou tuteur</span>
        </label>

        <div className="field">
          Comment préférez-vous être contacté ?
          <div className="choice-grid" style={{ marginTop: 8 }}>
            {CANAUX.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`choice${canal === c.id ? " selected" : ""}`}
                aria-pressed={canal === c.id}
                onClick={() => setCanal(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <label className="field">
            Date souhaitée
            <input
              type="date"
              value={date}
              min={bornes?.min}
              max={bornes?.max}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <div className="field">
            Créneau
            <div className="choice-grid" style={{ marginTop: 8, gridTemplateColumns: "repeat(3, 1fr)" }}>
              {CRENEAUX.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  className={`choice${creneau === c.id ? " selected" : ""}`}
                  aria-pressed={creneau === c.id}
                  onClick={() => setCreneau(c.id)}
                  style={{ justifyContent: "center", padding: "11px 6px" }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <label className="field">
          Un mot pour nous (facultatif)
          <textarea
            value={commentaire}
            maxLength={500}
            placeholder="Difficultés, examen à préparer, disponibilités particulières…"
            onChange={(e) => setCommentaire(e.target.value)}
          />
        </label>

        <label className="check">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            J'accepte d'être recontacté(e) par Codalog au sujet de ce diagnostic. Le numéro sert uniquement
            à cela.
          </span>
        </label>

        {SITE_KEY && <div ref={tsRef} style={{ margin: "12px 0" }} />}

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <div className="actions">
          <button type="submit" className="primary" disabled={busy}>
            {busy ? "Envoi en cours…" : "Envoyer ma demande"}
          </button>
          <Link href="/" className="btn-link">
            Retour
          </Link>
          {busy && <span className="small">Cela peut prendre quelques secondes.</span>}
        </div>
      </form>
    </main>
  );
}

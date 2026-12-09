import { createHmac } from "crypto";
import type { Report } from "./types";

/**
 * Résumé signé du diagnostic, transmis à Codalog (JWT HS256, valable 14 jours).
 *
 * - Aucune donnée personnelle : ni prénom, ni réponses détaillées.
 * - Signé avec SCOPEARK_HANDOFF_SECRET, partagé avec le backend de Codalog, qui vérifie
 *   la signature : le résumé ne peut donc pas être falsifié par l'élève.
 * - Serveur uniquement (ne jamais importer ce fichier depuis un composant client).
 */
const b64u = (input: Buffer | string) => Buffer.from(input).toString("base64url");

export function createHandoff(report: Report): string | null {
  const secret = process.env.SCOPEARK_HANDOFF_SECRET;
  if (!secret || secret.length < 32) return null; // non configuré : pas de bouton Codalog

  const iat = Math.floor(Date.now() / 1000);
  const payload = {
    iss: "scopeark",
    v: 2,
    iat,
    exp: iat + 14 * 24 * 3600,
    country: report.country,
    age: report.age,
    band: report.band,
    // Niveau complet du test, ex. « 3ème année secondaire · Mathématiques · 1er trimestre »
    level: report.contexte,
    mastery: report.levelLabel,
    pct: report.score.percent,
    dom: report.domains.map((d) => ({ k: d.domain, l: d.label, p: d.percent, r: d.rating })),
    plan: report.plan.map((p) => p.notion),
  };

  const head = b64u(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64u(JSON.stringify(payload));
  const sig = createHmac("sha256", secret).update(`${head}.${body}`).digest("base64url");
  return `${head}.${body}.${sig}`;
}

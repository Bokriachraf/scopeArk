import { createHmac, timingSafeEqual } from "crypto";

/**
 * Preuve de présence du professeur dans une salle.
 *
 * Le professeur (compte validé) obtient une preuve signée, qu'il publie dans la présence de
 * la salle. Les élèves la font vérifier par le serveur avant de pouvoir commencer un test :
 * personne ne peut se faire passer pour le prof en ajoutant un paramètre à l'adresse.
 *
 * La preuve expire au bout de 3 minutes et le professeur la renouvelle chaque minute :
 * une preuve recopiée par un élève ne sert donc que brièvement.
 * Serveur uniquement. Secret : SCOPEARK_ROOM_SECRET (32 caractères minimum).
 */
const MAX_AGE_MS = 3 * 60 * 1000;

const secret = (): string | null => {
  const s = process.env.SCOPEARK_ROOM_SECRET;
  return s && s.length >= 32 ? s : null;
};

const sign = (code: string, ts: number, key: string) =>
  createHmac("sha256", key).update(`prof:${code}:${ts}`).digest("base64url");

export const isValidRoomCode = (code: unknown): code is string =>
  typeof code === "string" && /^[a-z0-9]{6,32}$/i.test(code);

/** Retourne une preuve « ts.signature », ou null si le secret n'est pas configuré. */
export function makeProof(code: string): string | null {
  const key = secret();
  if (!key) return null;
  const ts = Date.now();
  return `${ts}.${sign(code, ts, key)}`;
}

export function checkProof(code: string, proof: unknown): boolean {
  const key = secret();
  if (!key || typeof proof !== "string") return false;

  const [tsStr, sig] = proof.split(".");
  const ts = Number(tsStr);
  if (!Number.isFinite(ts) || !sig || Math.abs(Date.now() - ts) > MAX_AGE_MS) return false;

  const expected = Buffer.from(sign(code, ts, key));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

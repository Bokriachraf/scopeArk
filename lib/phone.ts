/**
 * Pays proposés pour la demande de diagnostic et normalisation des numéros de téléphone.
 * Pur et sans dépendance : utilisable côté navigateur ET côté serveur.
 */
export type PaysCode = "TN" | "CA" | "FR";

export interface PaysInfo {
  code: PaysCode;
  nom: string;
  indicatif: string;
  flag: string;
  exemple: string;
}

export const PAYS: PaysInfo[] = [
  { code: "TN", nom: "Tunisie", indicatif: "+216", flag: "🇹🇳", exemple: "22 123 456" },
  { code: "CA", nom: "Canada", indicatif: "+1", flag: "🇨🇦", exemple: "514 555 0123" },
  { code: "FR", nom: "France", indicatif: "+33", flag: "🇫🇷", exemple: "06 12 34 56 78" },
];

const E164 = /^\+[1-9]\d{7,14}$/;

/**
 * Retourne le numéro au format international (ex. +21622123456), ou null s'il est invalide.
 * Accepte un numéro national (selon le pays choisi) ou déjà international (+… ou 00…).
 */
export function normaliserTel(saisie: string, pays: PaysCode): string | null {
  let s = saisie.replace(/[\s.\-()]/g, "");
  if (!s) return null;

  if (s.startsWith("00")) s = `+${s.slice(2)}`;
  if (s.startsWith("+")) return E164.test(s) ? s : null;

  if (!/^\d+$/.test(s)) return null;

  let complet: string;
  if (pays === "TN") {
    if (s.length !== 8) return null;
    complet = `+216${s}`;
  } else if (pays === "FR") {
    if (s.startsWith("0")) s = s.slice(1);
    if (s.length !== 9) return null;
    complet = `+33${s}`;
  } else {
    if (s.length === 11 && s.startsWith("1")) s = s.slice(1);
    if (s.length !== 10) return null;
    complet = `+1${s}`;
  }
  return E164.test(complet) ? complet : null;
}

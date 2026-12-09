import type { Band } from "./types";

export type BandInfo = { label: string; ages: string };

/** Tranches d'âge des tests « Canada » et « France ». */
export const BAND_INFO: Record<Band, BandInfo> = {
  "12-13": { label: "Secondaire 1–2", ages: "12–13 ans" },
  "14-15": { label: "Secondaire 3", ages: "14–15 ans" },
  "16-17": { label: "Secondaire 4–5", ages: "16–17 ans" },
};

export function bandForAge(age: number): Band | null {
  if (!Number.isInteger(age)) return null;
  if (age >= 12 && age <= 13) return "12-13";
  if (age >= 14 && age <= 15) return "14-15";
  if (age >= 16 && age <= 17) return "16-17";
  return null;
}

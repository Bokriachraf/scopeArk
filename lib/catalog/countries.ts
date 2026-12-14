import type { Country } from "../types";
import { BAND_INFO, bandForAge } from "../meta";

/**
 * Catalogue public : pays, niveaux, trimestres, sections et résolution vers un identifiant
 * de test. Ce fichier ne contient AUCUNE question ni réponse : il est utilisable côté
 * navigateur. Les tests eux-mêmes (avec corrigés) restent côté serveur, dans ./registry.ts.
 */

export interface CountryInfo {
  id: Country;
  label: string;
  flag: string;
  description: string;
  /** « age » : le test dépend de l'âge ; « level » : l'élève choisit son niveau, son trimestre (et sa section). */
  mode: "age" | "level";
}

export const COUNTRIES: CountryInfo[] = [
  {
    id: "standard",
    label: "Standard",
    flag: "🎓",
    description: "Programme tunisien · 7ème de base à 4ème secondaire",
    mode: "level",
  },
  {
    id: "canada",
    label: "Canada",
    flag: "🇨🇦",
    description: "Secondaire · le test dépend de l'âge",
    mode: "age",
  },
  {
    id: "france",
    label: "France",
    flag: "🇫🇷",
    description: "Collège et lycée · le test dépend de l'âge",
    mode: "age",
  },
];

export const AGES = [12, 13, 14, 15, 16, 17];

// ---------- Standard (programme tunisien) ----------

export interface StandardLevel {
  id: string;
  label: string;
  group: "base" | "secondaire";
  /** Les 2ème, 3ème et 4ème années secondaires se divisent en sections. */
  hasSections: boolean;
  /** Sections propres au niveau ; par défaut : SECTIONS. */
  sections?: Section[];
}

export const STANDARD_LEVELS: StandardLevel[] = [
  { id: "7b", label: "7ème année de base", group: "base", hasSections: false },
  { id: "8b", label: "8ème année de base", group: "base", hasSections: false },
  { id: "9b", label: "9ème année de base", group: "base", hasSections: false },
  { id: "1sec", label: "1ère année secondaire", group: "secondaire", hasSections: false },
  {
    id: "2sec",
    label: "2ème année secondaire",
    group: "secondaire",
    hasSections: true,
    sections: [
      { id: "sciences", label: "Sciences" },
      { id: "info", label: "Technologie de l'informatique" },
      { id: "eco", label: "Économie et services" },
      { id: "lettres", label: "Lettres" },
    ],
  },
  { id: "3sec", label: "3ème année secondaire", group: "secondaire", hasSections: true },
  { id: "4sec", label: "4ème année secondaire", group: "secondaire", hasSections: true },
];

export const GROUP_LABELS = {
  base: "Enseignement de base",
  secondaire: "Enseignement secondaire",
} as const;

export interface Trimester {
  id: 1 | 2 | 3;
  label: string;
}

export const TRIMESTERS: Trimester[] = [
  { id: 1, label: "1er trimestre" },
  { id: 2, label: "2ème trimestre" },
  { id: 3, label: "3ème trimestre" },
];

export interface Section {
  id: string;
  label: string;
}

export const SECTIONS: Section[] = [
  { id: "math", label: "Mathématiques" },
  { id: "exp", label: "Sciences expérimentales" },
  { id: "tech", label: "Sciences techniques" },
  { id: "info", label: "Sciences de l'informatique" },
  { id: "eco", label: "Économie et gestion" },
  { id: "lettres", label: "Lettres" },
];

/**
 * Tests réellement disponibles. À tenir synchronisé avec le registre serveur
 * (une vérification au démarrage signale tout écart). Pour ouvrir un nouveau niveau :
 * écrire le test, l'ajouter au registre, puis ajouter son identifiant ici.
 *
 * Convention des identifiants Standard : std-<niveau>-t<trimestre>[-<section>]
 */
export const AVAILABLE_TEST_IDS: ReadonlySet<string> = new Set([
  // Canada et France : par tranche d'âge
  "age-12-13",
  "age-14-15",
  "age-16-17",
  // 4ème année secondaire, 1er trimestre : 6 sections
  "std-4sec-t1-math",
  "std-4sec-t1-exp",
  "std-4sec-t1-tech",
  "std-4sec-t1-info",
  "std-4sec-t1-eco",
  "std-4sec-t1-lettres",
  // 1ère année secondaire, 1er trimestre : tronc commun
  "std-1sec-t1",
  // 2ème année secondaire, 1er trimestre : 4 sections
  "std-2sec-t1-sciences",
  "std-2sec-t1-info",
  "std-2sec-t1-eco",
  "std-2sec-t1-lettres",
  // 3ème année secondaire, 1er trimestre : 6 sections
  "std-3sec-t1-math",
  "std-3sec-t1-exp",
  "std-3sec-t1-tech",
  "std-3sec-t1-info",
  "std-3sec-t1-eco",
  "std-3sec-t1-lettres",
  // 3ème année secondaire, 2ème trimestre : 5 sections (Lettres absente du programme fourni)
  "std-3sec-t2-math",
  "std-3sec-t2-exp",
  "std-3sec-t2-tech",
  "std-3sec-t2-info",
  "std-3sec-t2-eco",
]);

/** Sections proposées pour un niveau. */
export function sectionsFor(level: StandardLevel): Section[] {
  return level.sections ?? SECTIONS;
}

// ---------- Sélection de l'élève ----------

export interface TestSelection {
  country: Country;
  age?: number;
  level?: string;
  trimester?: number;
  section?: string;
}

/** Identifiant du test correspondant à la sélection, ou null si elle est incomplète. */
export function resolveTestId(sel: TestSelection): string | null {
  if (sel.country !== "standard") {
    const band = sel.age ? bandForAge(sel.age) : null;
    return band ? `age-${band}` : null;
  }
  const level = STANDARD_LEVELS.find((l) => l.id === sel.level);
  if (!level) return null;
  if (!TRIMESTERS.some((t) => t.id === sel.trimester)) return null;
  const base = `std-${level.id}-t${sel.trimester}`;
  if (level.hasSections) {
    if (!sectionsFor(level).some((s) => s.id === sel.section)) return null;
    return `${base}-${sel.section}`;
  }
  return base;
}

export function isTestAvailable(testId: string | null): boolean {
  return !!testId && AVAILABLE_TEST_IDS.has(testId);
}

/** Vrai si au moins un test existe pour ce niveau (tous trimestres et sections confondus). */
export function levelHasTests(levelId: string): boolean {
  for (const id of AVAILABLE_TEST_IDS) if (id.startsWith(`std-${levelId}-`)) return true;
  return false;
}

/** Vrai si au moins un test existe pour ce niveau et ce trimestre (toutes sections confondues). */
export function trimesterHasTests(levelId: string, trimester: number): boolean {
  for (const id of AVAILABLE_TEST_IDS) if (id.startsWith(`std-${levelId}-t${trimester}`)) return true;
  return false;
}

/** Libellé lisible de la sélection (affichage avant le test et suivi en salle). */
export function describeSelection(sel: TestSelection): string {
  if (sel.country !== "standard") {
    const band = sel.age ? bandForAge(sel.age) : null;
    return band ? `${BAND_INFO[band].ages} · ${BAND_INFO[band].label}` : "";
  }
  const level = STANDARD_LEVELS.find((l) => l.id === sel.level);
  const trimester = TRIMESTERS.find((t) => t.id === sel.trimester);
  const section = level ? sectionsFor(level).find((s) => s.id === sel.section) : undefined;
  if (!level) return "";
  return [level.label, section?.label, trimester?.label].filter(Boolean).join(" · ");
}

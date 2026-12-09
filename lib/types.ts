import type { ErrorTag } from "./catalog/errors";
export type { ErrorTag };

// ---------- Catalogue de tests ----------

/** Tranche d'âge des tests « Canada » et « France ». */
export type Band = "12-13" | "14-15" | "16-17";

/** « standard » = programme tunisien. */
export type Country = "standard" | "canada" | "france";

/** Identifiant d'un domaine ; propre à chaque test (ex. "limites", "calcul_litteral"). */
export type DomainId = string;

export interface Option {
  id: string;
  label: string;
  correct?: boolean;
  /** Erreur typique que cette mauvaise réponse révèle. */
  errorTag?: ErrorTag;
}

export interface Question {
  id: string;
  domain: DomainId;
  /** Compétence observée (reprend le vocabulaire de la grille). */
  competency: string;
  statement: string;
  options: Option[];
}

/** Version envoyée au navigateur : sans bonne réponse ni étiquette d'erreur. */
export interface PublicQuestion {
  id: string;
  domain: DomainId;
  statement: string;
  options: { id: string; label: string }[];
}

export interface DomainDef {
  id: DomainId;
  label: string;
  /** Libellé court pour le radar. */
  short: string;
  /** Piste de remédiation quand aucune erreur type ne domine dans le domaine. */
  remediation: { notion: string; goal: string };
}

export interface TestDefinition {
  id: string;
  /** Pays pour lesquels ce test est proposé. */
  countries: Country[];
  /** Titre complet affiché dans le rapport, ex. « 3ème année secondaire · Mathématiques · 1er trimestre ». */
  contexte: string;
  band?: Band;
  domains: DomainDef[];
  questions: Question[];
}

/** Réponse de GET /api/questions : le test sans ses corrigés. */
export interface PublicTest {
  id: string;
  contexte: string;
  domains: { id: DomainId; label: string; short: string }[];
  questions: PublicQuestion[];
}

// ---------- Réponses & rapport ----------

export interface AnswerInput {
  questionId: string;
  /** null = « Je ne sais pas » */
  optionId: string | null;
  /** temps passé sur la question (ms) */
  ms: number;
  /** nombre de changements de réponse */
  changes: number;
}

export interface EvaluateRequest {
  testId: string;
  country?: Country;
  age?: number;
  name?: string;
  answers: AnswerInput[];
}

/** Suivi en direct du test, envoyé de l'élève vers le prof dans une salle. */
export interface LiveProgress {
  name?: string;
  contexte?: string;
  index: number;
  total: number;
  statement: string;
  /** undefined = pas encore répondu, null = « Je ne sais pas » */
  chosen?: string | null;
  answered: number;
  finished?: boolean;
}

export type Rating = "Acquis" | "Fragile" | "Non acquis";
export type Priority = "Haute" | "Moyenne" | "Basse";

export interface QuestionResult {
  id: string;
  domain: DomainId;
  competency: string;
  statement: string;
  chosenLabel: string | null;
  correctLabel: string;
  correct: boolean;
  skipped: boolean;
  errorTag?: ErrorTag;
  rating: Rating;
  ms: number;
  changes: number;
}

export interface DomainSummary {
  domain: DomainId;
  label: string;
  /** Absent des anciens rapports partagés : retomber sur `label`. */
  short?: string;
  correct: number;
  total: number;
  percent: number;
  rating: Rating;
  priority: Priority;
  strengths: string[];
  toConsolidate: string[];
}

export interface ErrorSummary {
  tag: ErrorTag;
  label: string;
  count: number;
  status: "observée" | "isolée";
  examples: { n: number; answer: string }[];
}

export interface StrategyIndicator {
  key: string;
  label: string;
  value: "Oui" | "Parfois" | "Non";
  detail: string;
}

export interface RemediationItem {
  order: number;
  notion: string;
  goal: string;
}

export interface Report {
  version: 1;
  generatedAt: string;
  name?: string;
  /** Les champs testId / country / contexte sont absents des anciens rapports partagés. */
  testId?: string;
  country?: Country;
  contexte?: string;
  age?: number;
  band?: Band;
  /** Niveau de maîtrise global (ex. « Maîtrise partielle »). */
  levelLabel: string;
  durationSec: number;
  score: { correct: number; total: number; percent: number };
  results: QuestionResult[];
  domains: DomainSummary[];
  errors: ErrorSummary[];
  strategies: StrategyIndicator[];
  plan: RemediationItem[];
  parent: { forces: string; priorites: string; prochaineEtape: string };
  /** Résumé signé (JWT HS256) à transmettre à Codalog. Absent si le secret n'est pas configuré. */
  handoff?: string;
}

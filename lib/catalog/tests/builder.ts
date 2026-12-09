import type { ErrorTag, Option, Question } from "../../types";

/** Hachage déterministe (FNV-1a) : mêmes identifiants sur toutes les instances du serveur. */
function hash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

/** Mauvaise réponse : [libellé, erreur typique révélée]. */
export type Wrong = [label: string, tag: ErrorTag];

/**
 * Construit une question à choix multiples.
 *
 * - L'identifiant de chaque option est un hachage de (question, libellé) : stable d'un
 *   appel à l'autre, et sans rapport avec la bonne réponse.
 * - Les options sont triées par cet identifiant : l'ordre envoyé au navigateur ne révèle
 *   donc pas la position de la bonne réponse (qui serait sinon toujours la première).
 */
export function mcq(
  id: string,
  domain: string,
  competency: string,
  statement: string,
  correct: string,
  wrongs: Wrong[]
): Question {
  const make = (label: string, extra: Partial<Option>): Option => ({
    id: `o${hash(`${id}|${label}`)}`,
    label,
    ...extra,
  });

  const options = [
    make(correct, { correct: true }),
    ...wrongs.map(([label, errorTag]) => make(label, { errorTag })),
  ].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  if (new Set(options.map((o) => o.id)).size !== options.length) {
    throw new Error(`[catalog] options en double dans la question ${id}`);
  }
  return { id, domain, competency, statement, options };
}

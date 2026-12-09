import type { PublicTest, TestDefinition } from "../types";
import { toPublic } from "../questions";
import { AVAILABLE_TEST_IDS } from "./countries";
import { AGE_TESTS } from "./tests/age-bands";
import { std3Math } from "./tests/std-3sec-math";
import { std3Exp } from "./tests/std-3sec-exp";
import { std3Tech } from "./tests/std-3sec-tech";
import { std3Info } from "./tests/std-3sec-info";
import { std3Eco } from "./tests/std-3sec-eco";
import { std3Lettres } from "./tests/std-3sec-lettres";

/**
 * Registre SERVEUR de tous les tests (avec leurs corrigés).
 * Ne jamais importer ce fichier depuis un composant client.
 *
 * Pour ajouter un test : créer sa définition dans ./tests, l'ajouter à ALL ci-dessous,
 * puis déclarer son identifiant dans AVAILABLE_TEST_IDS (countries.ts).
 */
const ALL: TestDefinition[] = [
  ...AGE_TESTS,
  std3Math,
  std3Exp,
  std3Tech,
  std3Info,
  std3Eco,
  std3Lettres,
];

const BY_ID = new Map(ALL.map((t) => [t.id, t]));

export function getTest(id: string): TestDefinition | undefined {
  return BY_ID.get(id);
}

/** Le test sans corrigés, tel qu'envoyé au navigateur. */
export function toPublicTest(test: TestDefinition): PublicTest {
  return {
    id: test.id,
    contexte: test.contexte,
    domains: test.domains.map(({ id, label, short }) => ({ id, label, short })),
    questions: test.questions.map(toPublic),
  };
}

// ---------- Vérifications de cohérence au démarrage ----------

for (const id of AVAILABLE_TEST_IDS) {
  if (!BY_ID.has(id)) console.error(`[catalogue] test déclaré disponible mais absent du registre : ${id}`);
}
for (const test of ALL) {
  if (!AVAILABLE_TEST_IDS.has(test.id)) {
    console.warn(`[catalogue] test présent mais non déclaré disponible : ${test.id}`);
  }
  const domainIds = new Set(test.domains.map((d) => d.id));
  for (const q of test.questions) {
    if (!domainIds.has(q.domain)) {
      console.error(`[catalogue] ${test.id} : question ${q.id} dans un domaine inconnu (${q.domain})`);
    }
    if (q.options.filter((o) => o.correct).length !== 1) {
      console.error(`[catalogue] ${test.id} : question ${q.id} doit avoir exactement une bonne réponse`);
    }
  }
}

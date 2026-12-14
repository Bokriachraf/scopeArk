import type { PublicTest, TestDefinition } from "../types";
import { toPublic } from "../questions";
import { AVAILABLE_TEST_IDS } from "./countries";
import { AGE_TESTS } from "./tests/age-bands";
import { std1Sec } from "./tests/std-1sec-t1";
import { std2Sciences, std2Info } from "./tests/std-2sec-t1-commun";
import { std2Eco } from "./tests/std-2sec-t1-eco";
import { std2Lettres } from "./tests/std-2sec-t1-lettres";
import { std3Math } from "./tests/std-3sec-t1-math";
import { std4Math } from "./tests/std-4sec-t1-math";
import { std4Exp } from "./tests/std-4sec-t1-exp";
import { std4Tech } from "./tests/std-4sec-t1-tech";
import { std4Info } from "./tests/std-4sec-t1-info";
import { std4Eco } from "./tests/std-4sec-t1-eco";
import { std4Lettres } from "./tests/std-4sec-t1-lettres";
import { std3Exp } from "./tests/std-3sec-t1-exp";
import { std3Tech } from "./tests/std-3sec-t1-tech";
import { std3Info } from "./tests/std-3sec-t1-info";
import { std3Eco } from "./tests/std-3sec-t1-eco";
import { std3Lettres } from "./tests/std-3sec-t1-lettres";
import { std3T2Math } from "./tests/std-3sec-t2-math";
import { std3T2Exp } from "./tests/std-3sec-t2-exp";
import { std3T2Tech } from "./tests/std-3sec-t2-tech";
import { std3T2Info } from "./tests/std-3sec-t2-info";
import { std3T2Eco } from "./tests/std-3sec-t2-eco";
import { std4Math } from "./tests/std-4sec-t1-math";
import { std4Exp } from "./tests/std-4sec-t1-exp";
import { std4Tech } from "./tests/std-4sec-t1-tech";
import { std4Info } from "./tests/std-4sec-t1-info";
import { std4Eco } from "./tests/std-4sec-t1-eco";

/**
 * Registre SERVEUR de tous les tests (avec leurs corrigés).
 * Ne jamais importer ce fichier depuis un composant client.
 *
 * Pour ajouter un test : créer sa définition dans ./tests, l'ajouter à ALL ci-dessous,
 * puis déclarer son identifiant dans AVAILABLE_TEST_IDS (countries.ts).
 */
const ALL: TestDefinition[] = [
  ...AGE_TESTS,
  // 1ère année secondaire, 1er trimestre (tronc commun)
  std1Sec,
  // 4ème année secondaire, 1er trimestre
  std4Math,
  std4Exp,
  std4Tech,
  std4Info,
  std4Eco,
  std4Lettres,
  // 2ème année secondaire, 1er trimestre
  std2Sciences,
  std2Info,
  std2Eco,
  std2Lettres,
  // 3ème année secondaire, 1er trimestre
  std3Math,
  std3Exp,
  std3Tech,
  std3Info,
  std3Eco,
  std3Lettres,
  // 3ème année secondaire, 2ème trimestre (pas de test Lettres : absent du programme fourni)
  std3T2Math,
  std3T2Exp,
  std3T2Tech,
  std3T2Info,
  std3T2Eco,
  // 4ème année secondaire, 1er trimestre (pas de test Lettres : absent du programme fourni)
  std4Math,
  std4Exp,
  std4Tech,
  std4Info,
  std4Eco,
];

const BY_ID = new Map(ALL.map((t) => [t.id, t]));

/**
 * Anciens identifiants (avant l'introduction du choix du trimestre) : ils restent valides
 * pour les sessions de navigateur déjà ouvertes.
 */
const LEGACY_IDS: Record<string, string> = {
  "std-3sec-math": "std-3sec-t1-math",
  "std-3sec-exp": "std-3sec-t1-exp",
  "std-3sec-tech": "std-3sec-t1-tech",
  "std-3sec-info": "std-3sec-t1-info",
  "std-3sec-eco": "std-3sec-t1-eco",
  "std-3sec-lettres": "std-3sec-t1-lettres",
};

export function getTest(id: string): TestDefinition | undefined {
  return BY_ID.get(LEGACY_IDS[id] ?? id);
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

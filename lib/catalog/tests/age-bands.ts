import type { Band, DomainDef, TestDefinition } from "../../types";
import { BAND_INFO } from "../../meta";
import { band1213 } from "../../questions/band-12-13";
import { band1415 } from "../../questions/band-14-15";
import { band1617 } from "../../questions/band-16-17";

/** Domaines communs aux tests par tranche d'âge (Canada et France). */
const DOMAINS: DomainDef[] = [
  {
    id: "calcul_numerique",
    label: "Calcul numérique",
    short: "Numérique",
    remediation: {
      notion: "Calcul numérique : priorité des opérations, signes, fractions et pourcentages",
      goal: "Réussir 4 calculs sur 5 en expliquant chaque étape à voix haute",
    },
  },
  {
    id: "calcul_litteral",
    label: "Calcul littéral",
    short: "Littéral",
    remediation: {
      notion: "Calcul littéral : réduire, développer et factoriser des expressions",
      goal: "Réduire et développer 5 expressions sans erreur de signe",
    },
  },
  {
    id: "equations",
    label: "Équations",
    short: "Équations",
    remediation: {
      notion: "Équations : isoler l'inconnue en gardant l'égalité équilibrée",
      goal: "Résoudre 5 équations et vérifier chaque solution par substitution",
    },
  },
  {
    id: "fonctions",
    label: "Fonctions / tableaux",
    short: "Fonctions",
    remediation: {
      notion: "Fonctions : image, antécédent et tableaux de valeurs",
      goal: "Calculer une image et retrouver un antécédent sans confusion",
    },
  },
  {
    id: "problemes",
    label: "Graphiques / problèmes",
    short: "Problèmes",
    remediation: {
      notion: "Problèmes : traduire une situation en équation ou en fonction, lire un graphique",
      goal: "Modéliser 3 situations différentes, résoudre puis valider la réponse",
    },
  },
];

function ageTest(band: Band, questions: TestDefinition["questions"]): TestDefinition {
  const info = BAND_INFO[band];
  return {
    id: `age-${band}`,
    countries: ["canada", "france"],
    contexte: `${info.ages} · ${info.label}`,
    band,
    domains: DOMAINS,
    questions,
  };
}

export const AGE_TESTS: TestDefinition[] = [
  ageTest("12-13", band1213),
  ageTest("14-15", band1415),
  ageTest("16-17", band1617),
];

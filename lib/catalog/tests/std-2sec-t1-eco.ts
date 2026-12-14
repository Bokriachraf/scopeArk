import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 2ème année secondaire · Économie et services · 1er trimestre */
export const std2Eco: TestDefinition = {
  id: "std-2sec-t1-eco",
  countries: ["standard"],
  contexte: "2ème année secondaire · Économie et services · 1er trimestre",
  domains: [
    {
      id: "pourcentages",
      label: "Pourcentages et proportions",
      short: "Pourcentages",
      remediation: {
        notion: "Pourcentages : coefficient multiplicateur, évolutions successives et taux",
        goal: "Résoudre 6 problèmes d'évolution avec le coefficient multiplicateur",
      },
    },
    {
      id: "premier_degre",
      label: "Problèmes du 1er degré",
      short: "1er degré",
      remediation: {
        notion: "1er degré : équations, inéquations et systèmes à deux inconnues",
        goal: "Résoudre 5 équations et 4 systèmes en vérifiant les solutions",
      },
    },
    {
      id: "second_degre",
      label: "Problèmes du 2nd degré (début)",
      short: "2nd degré",
      remediation: {
        notion: "2nd degré : résolution d'équations et signe du trinôme",
        goal: "Résoudre 5 équations et étudier le signe de 4 trinômes",
      },
    },
    {
      id: "effectifs",
      label: "Statistiques : effectifs et classes",
      short: "Effectifs",
      remediation: {
        notion: "Statistiques : effectifs, fréquences et regroupement en classes",
        goal: "Dresser 3 tableaux d'effectifs et de fréquences",
      },
    },
    {
      id: "indicateurs",
      label: "Statistiques : position et dispersion",
      short: "Indicateurs",
      remediation: {
        notion: "Moyenne, médiane, quartiles, étendue et écart-type",
        goal: "Calculer ces indicateurs sur 4 séries",
      },
    },
  ],
  questions: [
    // ----- Pourcentages -----
    mcq("g2-P1", "pourcentages", "Applique une hausse en pourcentage", "Un article à $80$ dinars augmente de $25\\,\\%$. Son nouveau prix est :", "$100$ dinars", [
      ["$105$ dinars", "pourcentages"],
      ["$20$ dinars", "pourcentages"],
      ["$60$ dinars", "pourcentages"],
    ]),
    mcq("g2-P2", "pourcentages", "Calcule l'effet de deux évolutions successives", "Une hausse de $20\\,\\%$ suivie d'une baisse de $20\\,\\%$ correspond à :", "une baisse de $4\\,\\%$", [
      ["aucune variation", "pourcentages"],
      ["une hausse de $4\\,\\%$", "pourcentages"],
      ["une baisse de $40\\,\\%$", "pourcentages"],
    ]),

    // ----- 1er degré -----
    mcq("g2-E1", "premier_degre", "Résout une équation du 1er degré", "La solution de $5x-7=3x+9$ est :", "$x=8$", [
      ["$x=1$", "erreur_signe"],
      ["$x=2$", "isoler_inconnue"],
      ["$x=-8$", "erreur_signe"],
    ]),
    mcq("g2-E2", "premier_degre", "Résout un système à deux inconnues", "La solution $(x\\,;y)$ du système $2x+3y=12$ et $x-y=1$ est :", "$(3\\,;2)$", [
      ["$(2\\,;3)$", "systemes_lineaires"],
      ["$(6\\,;0)$", "systemes_lineaires"],
      ["$(4\\,;3)$", "systemes_lineaires"],
    ]),

    // ----- 2nd degré -----
    mcq("g2-Q1", "second_degre", "Résout une équation du 2nd degré", "Les solutions de $x^2-x-6=0$ sont :", "$-2$ et $3$", [
      ["$2$ et $-3$", "erreur_signe"],
      ["$1$ et $-6$", "second_degre"],
      ["il n'y en a aucune", "second_degre"],
    ]),
    mcq("g2-Q2", "second_degre", "Détermine le signe d'un trinôme", "Les solutions de $x^2-4x+3<0$ sont :", "$]1\\,;3[$", [
      ["$]-\\infty\\,;1[\\cup]3\\,;+\\infty[$", "second_degre"],
      ["$]-3\\,;-1[$", "erreur_signe"],
      ["l'ensemble vide", "second_degre"],
    ]),

    // ----- Effectifs et classes -----
    mcq("g2-F1", "effectifs", "Calcule une fréquence", "Sur $20$ élèves, $8$ ont obtenu la note $12$. La fréquence de cette note est :", "$40\\,\\%$", [
      ["$8\\,\\%$", "statistiques"],
      ["$32\\,\\%$", "statistiques"],
      ["$4\\,\\%$", "statistiques"],
    ]),
    mcq("g2-F2", "effectifs", "Détermine le centre d'une classe", "Le centre de la classe $[10\\,;20[$ est :", "$15$", [
      ["$10$", "statistiques"],
      ["$20$", "statistiques"],
      ["$5$", "statistiques"],
    ]),

    // ----- Position et dispersion -----
    mcq("g2-M1", "indicateurs", "Détermine la médiane d'une série", "La médiane de la série $12\\,;5\\,;9\\,;15\\,;7$ est :", "$9$", [
      ["$9{,}6$", "statistiques"],
      ["$10$", "statistiques"],
      ["$12$", "statistiques"],
    ]),
    mcq("g2-M2", "indicateurs", "Relie la variance et l'écart-type", "Une série a pour variance $9$. Son écart-type est :", "$3$", [
      ["$81$", "statistiques"],
      ["$9$", "statistiques"],
      ["$4{,}5$", "statistiques"],
    ]),
  ],
};

import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Lettres · 1er trimestre */
export const std3Lettres: TestDefinition = {
  id: "std-3sec-t1-lettres",
  countries: ["standard"],
  contexte: "3ème année secondaire · Lettres · 1er trimestre",
  domains: [
    {
      id: "pourcentages",
      label: "Pourcentages",
      short: "Pourcentages",
      remediation: {
        notion: "Pourcentages : variation, base de calcul et coefficient multiplicateur",
        goal: "Résoudre 5 problèmes de pourcentages avec la méthode du coefficient",
      },
    },
    {
      id: "degre1",
      label: "Équations et inéquations du 1er degré",
      short: "1er degré",
      remediation: {
        notion: "Équations et inéquations du 1er degré : isoler l'inconnue, sens de l'inégalité",
        goal: "Résoudre 5 équations et 4 inéquations avec vérification",
      },
    },
    {
      id: "degre2",
      label: "Équations et inéquations du 2nd degré",
      short: "2nd degré",
      remediation: {
        notion: "Second degré : factorisation, racines et signe du trinôme",
        goal: "Résoudre 5 équations et 4 inéquations du second degré",
      },
    },
    {
      id: "moyenne_mediane",
      label: "Statistiques : moyenne et médiane",
      short: "Moy. / médiane",
      remediation: {
        notion: "Moyenne et médiane : série ordonnée, effectif pair ou impair",
        goal: "Calculer moyenne et médiane de 5 séries",
      },
    },
    {
      id: "variance",
      label: "Statistiques : variance",
      short: "Variance",
      remediation: {
        notion: "Variance et dispersion : écarts à la moyenne, effet d'un changement de la série",
        goal: "Calculer la variance de 4 séries et prévoir l'effet d'une translation",
      },
    },
  ],
  questions: [
    // ----- Pourcentages -----
    mcq(
      "l-P1",
      "pourcentages",
      "Calcule un pourcentage d'augmentation",
      "Le prix d'un article passe de $80$ à $92$. Le pourcentage d'augmentation est :",
      "$15\\,\\%$",
      [
        ["$12\\,\\%$", "pourcentages"],
        ["$13{,}04\\,\\%$", "pourcentages"],
        ["$8\\,\\%$", "pourcentages"],
      ]
    ),
    mcq(
      "l-P2",
      "pourcentages",
      "Retrouve une valeur initiale après une baisse",
      "Après une réduction de $25\\,\\%$, un article coûte $60$. Son prix initial était :",
      "$80$",
      [
        ["$75$", "pourcentages"],
        ["$85$", "pourcentages"],
        ["$45$", "pourcentages"],
      ]
    ),

    // ----- 1er degré -----
    mcq(
      "l-D1",
      "degre1",
      "Résout une équation du 1er degré avec x des deux côtés",
      "Résous : $3x-5=2x+4$",
      "$x=9$",
      [
        ["$x=-1$", "erreur_signe"],
        ["$x=1$", "isoler_inconnue"],
        ["$x=3$", "isoler_inconnue"],
      ]
    ),
    mcq(
      "l-D2",
      "degre1",
      "Résout une inéquation du 1er degré",
      "Résous : $-2x+6>0$",
      "$x<3$",
      [
        ["$x>3$", "inequation"],
        ["$x<-3$", "erreur_signe"],
        ["$x>-3$", "inequation"],
      ]
    ),

    // ----- 2nd degré -----
    mcq(
      "l-Q1",
      "degre2",
      "Résout une équation du second degré",
      "Les solutions de $x^2-5x+6=0$ sont :",
      "$2$ et $3$",
      [
        ["$-2$ et $-3$", "erreur_signe"],
        ["$1$ et $6$", "factorisation"],
        ["$-1$ et $-6$", "factorisation"],
      ]
    ),
    mcq(
      "l-Q2",
      "degre2",
      "Résout une inéquation du second degré",
      "L'ensemble des solutions de $x^2-4\\le0$ est :",
      "$[-2\\,;2]$",
      [
        ["$]-\\infty\\,;-2]\\cup[2\\,;+\\infty[$", "second_degre"],
        ["$]-2\\,;2[$", "second_degre"],
        ["$[-2\\,;+\\infty[$", "second_degre"],
      ]
    ),

    // ----- Moyenne et médiane -----
    mcq(
      "l-S1",
      "moyenne_mediane",
      "Calcule la moyenne d'une série",
      "La moyenne de la série $8\\,;10\\,;12\\,;14\\,;16$ est :",
      "$12$",
      [
        ["$60$", "statistiques"],
        ["$10$", "statistiques"],
        ["$14$", "statistiques"],
      ]
    ),
    mcq(
      "l-S2",
      "moyenne_mediane",
      "Détermine la médiane d'une série (à ordonner d'abord)",
      "La médiane de la série $2\\,;8\\,;3\\,;10\\,;7$ est :",
      "$7$",
      [
        ["$6$", "statistiques"],
        ["$3$", "statistiques"],
        ["$8$", "statistiques"],
      ]
    ),

    // ----- Variance -----
    mcq(
      "l-V1",
      "variance",
      "Calcule la variance d'une série",
      "La variance de la série $2\\,;4\\,;4\\,;6$ est :",
      "$2$",
      [
        ["$8$", "statistiques"],
        ["$4$", "statistiques"],
        ["$\\sqrt2$", "statistiques"],
      ]
    ),
    mcq(
      "l-V2",
      "variance",
      "Prévoit l'effet d'une translation sur la variance",
      "Si l'on ajoute $5$ à toutes les valeurs d'une série, sa variance :",
      "ne change pas",
      [
        ["augmente de $5$", "statistiques"],
        ["est multipliée par $5$", "statistiques"],
        ["augmente de $25$", "statistiques"],
      ]
    ),
  ],
};

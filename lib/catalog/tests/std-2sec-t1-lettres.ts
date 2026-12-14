import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 2ème année secondaire · Lettres · 1er trimestre */
export const std2Lettres: TestDefinition = {
  id: "std-2sec-t1-lettres",
  countries: ["standard"],
  contexte: "2ème année secondaire · Lettres · 1er trimestre",
  domains: [
    {
      id: "numerique",
      label: "Calcul numérique",
      short: "Numérique",
      remediation: {
        notion: "Calcul numérique : fractions et puissances",
        goal: "Réussir 8 calculs avec fractions et puissances",
      },
    },
    {
      id: "algebrique",
      label: "Calcul algébrique",
      short: "Algébrique",
      remediation: {
        notion: "Calcul algébrique : développement et factorisation",
        goal: "Développer 5 expressions et en factoriser 5 autres",
      },
    },
    {
      id: "equations",
      label: "Équations du 1er degré",
      short: "Équations",
      remediation: {
        notion: "Équations du 1er degré dans ℝ",
        goal: "Résoudre 6 équations et vérifier chaque solution",
      },
    },
    {
      id: "inequations",
      label: "Inéquations du 1er degré",
      short: "Inéquations",
      remediation: {
        notion: "Inéquations du 1er degré et représentation sur une droite graduée",
        goal: "Résoudre et représenter 5 inéquations",
      },
    },
  ],
  questions: [
    // ----- Calcul numérique -----
    mcq("l2-N1", "numerique", "Additionne des fractions", "$\\dfrac12+\\dfrac13=$", "$\\dfrac56$", [
      ["$\\dfrac25$", "fractions"],
      ["$\\dfrac16$", "fractions"],
      ["$\\dfrac23$", "fractions"],
    ]),
    mcq("l2-N2", "numerique", "Multiplie des puissances", "$2^3\\times2^2=$", "$32$", [
      ["$64$", "puissances"],
      ["$12$", "puissances"],
      ["$1024$", "puissances"],
    ]),

    // ----- Calcul algébrique -----
    mcq("l2-A1", "algebrique", "Développe un carré", "$(x+3)^2=$", "$x^2+6x+9$", [
      ["$x^2+9$", "factorisation"],
      ["$x^2+3x+9$", "distributivite_incomplete"],
      ["$x^2+6x+6$", "erreur_calcul"],
    ]),
    mcq("l2-A2", "algebrique", "Factorise une différence de deux carrés", "La forme factorisée de $x^2-25$ est :", "$(x-5)(x+5)$", [
      ["$(x-5)^2$", "factorisation"],
      ["$(x-25)(x+1)$", "factorisation"],
      ["$x(x-25)$", "factorisation"],
    ]),

    // ----- Équations -----
    mcq("l2-E1", "equations", "Résout une équation avec parenthèses", "La solution de $3(x-2)=9$ est :", "$x=5$", [
      ["$x=\\dfrac{11}{3}$", "distributivite_incomplete"],
      ["$x=1$", "erreur_signe"],
      ["$x=3$", "isoler_inconnue"],
    ]),
    mcq("l2-E2", "equations", "Résout une équation avec un quotient", "La solution de $\\dfrac{x}{4}+1=3$ est :", "$x=8$", [
      ["$x=11$", "operation_un_membre"],
      ["$x=16$", "operation_un_membre"],
      ["$x=\\dfrac12$", "isoler_inconnue"],
    ]),

    // ----- Inéquations -----
    mcq("l2-I1", "inequations", "Résout une inéquation avec un coefficient négatif", "Les solutions de $-2x+4>0$ sont :", "$]-\\infty\\,;2[$", [
      ["$]2\\,;+\\infty[$", "inequation"],
      ["$]-\\infty\\,;-2[$", "erreur_signe"],
      ["$]-2\\,;+\\infty[$", "inequation"],
    ]),
    mcq("l2-I2", "inequations", "Représente des solutions sur une droite graduée", "Sur une droite graduée, les solutions de $2x+2\\ge0$ sont les points situés :", "à droite de $-1$, avec $-1$ inclus", [
      ["à gauche de $-1$, avec $-1$ inclus", "inequation"],
      ["à droite de $-1$, avec $-1$ exclu", "inequation"],
      ["à droite de $1$, avec $1$ inclus", "erreur_signe"],
    ]),
  ],
};

import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 2ème année secondaire · Sciences et Technologie de l'informatique (programme commun) · 1er trimestre */
function std2Commun(section: "sciences" | "info", label: string): TestDefinition {
  return {
    id: `std-2sec-t1-${section}`,
    countries: ["standard"],
    contexte: `2ème année secondaire · ${label} · 1er trimestre`,
    domains: [
      {
        id: "calcul_reels",
        label: "Calcul dans ℝ",
        short: "Calcul ℝ",
        remediation: {
          notion: "Calcul dans ℝ : puissances, racines carrées, valeur absolue et encadrements",
          goal: "Réussir 8 calculs avec racines et valeurs absolues",
        },
      },
      {
        id: "premier_degre",
        label: "Problèmes du 1er degré",
        short: "1er degré",
        remediation: {
          notion: "1er degré : équations, inéquations, tableaux de signes et systèmes linéaires",
          goal: "Résoudre 4 inéquations avec tableau de signes et 4 systèmes",
        },
      },
      {
        id: "second_degre",
        label: "Problèmes du 2nd degré",
        short: "2nd degré",
        remediation: {
          notion: "2nd degré : discriminant et factorisation du trinôme",
          goal: "Calculer 6 discriminants et factoriser 4 trinômes",
        },
      },
      {
        id: "vecteurs",
        label: "Calcul vectoriel et barycentre",
        short: "Vecteurs",
        remediation: {
          notion: "Vecteurs : colinéarité, coordonnées et barycentre de 2 et 3 points",
          goal: "Tester la colinéarité sur 5 couples et placer 4 barycentres",
        },
      },
      {
        id: "translations",
        label: "Translations",
        short: "Translations",
        remediation: {
          notion: "Translations : propriétés de conservation et images de figures usuelles",
          goal: "Construire l'image de 4 figures par une translation",
        },
      },
      {
        id: "homotheties",
        label: "Homothéties",
        short: "Homothéties",
        remediation: {
          notion: "Homothéties : définition, rapport k et propriétés caractéristiques",
          goal: "Construire 4 images par homothétie, avec des rapports positifs et négatifs",
        },
      },
    ],
    questions: [
      // ----- Calcul dans R -----
      mcq("s2-R1", "calcul_reels", "Simplifie une somme de racines carrées", "$\\sqrt{50}+\\sqrt{8}=$", "$7\\sqrt2$", [
        ["$\\sqrt{58}$", "puissances"],
        ["$10\\sqrt2$", "erreur_calcul"],
        ["$29\\sqrt2$", "erreur_calcul"],
      ]),
      mcq("s2-R2", "calcul_reels", "Traduit une valeur absolue en intervalle", "L'ensemble des réels $x$ tels que $|x-3|\\le2$ est :", "$[1\\,;5]$", [
        ["$]-\\infty\\,;5]$", "valeur_absolue"],
        ["$[-5\\,;-1]$", "valeur_absolue"],
        ["$]-\\infty\\,;1]\\cup[5\\,;+\\infty[$", "valeur_absolue"],
      ]),

      // ----- 1er degré -----
      mcq("s2-P1", "premier_degre", "Résout une inéquation produit avec un tableau de signes", "Les solutions de $(x-2)(x+3)\\le0$ sont :", "$[-3\\,;2]$", [
        ["$]-\\infty\\,;-3]\\cup[2\\,;+\\infty[$", "inequation"],
        ["$[-2\\,;3]$", "erreur_signe"],
        ["$]-\\infty\\,;2]$", "inequation"],
      ]),
      mcq("s2-P2", "premier_degre", "Résout un système de deux équations", "La solution $(x\\,;y)$ du système $x+y=7$ et $x-y=1$ est :", "$(4\\,;3)$", [
        ["$(3\\,;4)$", "systemes_lineaires"],
        ["$(6\\,;1)$", "systemes_lineaires"],
        ["$(5\\,;2)$", "systemes_lineaires"],
      ]),

      // ----- 2nd degré -----
      mcq("s2-T1", "second_degre", "Calcule un discriminant", "Le discriminant de $2x^2-3x-2$ est :", "$25$", [
        ["$-7$", "erreur_signe"],
        ["$17$", "second_degre"],
        ["$7$", "second_degre"],
      ]),
      mcq("s2-T2", "second_degre", "Factorise un trinôme", "La forme factorisée de $x^2-5x+6$ est :", "$(x-2)(x-3)$", [
        ["$(x+2)(x+3)$", "erreur_signe"],
        ["$(x-1)(x-6)$", "factorisation"],
        ["$(x+1)(x-6)$", "factorisation"],
      ]),

      // ----- Vecteurs et barycentre -----
      mcq("s2-V1", "vecteurs", "Reconnaît des vecteurs colinéaires", "Lequel de ces vecteurs est colinéaire à $\\vec u(2\\,;-3)$ ?", "$\\vec v(-4\\,;6)$", [
        ["$\\vec v(3\\,;2)$", "vecteurs_barycentre"],
        ["$\\vec v(4\\,;6)$", "erreur_signe"],
        ["$\\vec v(-2\\,;-3)$", "vecteurs_barycentre"],
      ]),
      mcq("s2-V2", "vecteurs", "Calcule les coordonnées d'un barycentre", "Soit $A(1\\,;2)$ et $B(5\\,;6)$. Le barycentre de $(A,1)$ et $(B,3)$ a pour coordonnées :", "$(4\\,;5)$", [
        ["$(2\\,;3)$", "vecteurs_barycentre"],
        ["$(3\\,;4)$", "vecteurs_barycentre"],
        ["$(16\\,;20)$", "vecteurs_barycentre"],
      ]),

      // ----- Translations -----
      mcq("s2-L1", "translations", "Détermine l'image d'un point par une translation", "L'image de $M(2\\,;-1)$ par la translation de vecteur $\\vec u(3\\,;4)$ est :", "$(5\\,;3)$", [
        ["$(-1\\,;-5)$", "transformations"],
        ["$(6\\,;-4)$", "transformations"],
        ["$(1\\,;5)$", "erreur_calcul"],
      ]),
      mcq("s2-L2", "translations", "Connaît l'image d'un cercle par une translation", "L'image d'un cercle de rayon $3$ par une translation de vecteur non nul est :", "un cercle de rayon $3$ et de centre translaté", [
        ["un cercle de rayon $6$", "transformations"],
        ["une droite", "transformations"],
        ["le même cercle", "transformations"],
      ]),

      // ----- Homothéties -----
      mcq("s2-H1", "homotheties", "Détermine l'image d'un point par une homothétie", "L'image de $M(1\\,;3)$ par l'homothétie de centre $O$ et de rapport $-2$ est :", "$(-2\\,;-6)$", [
        ["$(2\\,;6)$", "erreur_signe"],
        ["$(-1\\,;1)$", "transformations"],
        ["$\\left(-\\dfrac12\\,;-\\dfrac32\\right)$", "transformations"],
      ]),
      mcq("s2-H2", "homotheties", "Utilise le rapport d'une homothétie sur les longueurs", "Par une homothétie de rapport $3$, un segment de $4$ cm a pour image un segment de :", "$12$ cm", [
        ["$7$ cm", "transformations"],
        ["$36$ cm", "transformations"],
        ["$\\dfrac43$ cm", "transformations"],
      ]),
    ],
  };
}

export const std2Sciences = std2Commun("sciences", "Sciences");
export const std2Info = std2Commun("info", "Technologie de l'informatique");

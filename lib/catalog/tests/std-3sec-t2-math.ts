import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Mathématiques · 2ème trimestre */
export const std3T2Math: TestDefinition = {
  id: "std-3sec-t2-math",
  countries: ["standard"],
  contexte: "3ème année secondaire · Mathématiques · 2ème trimestre",
  domains: [
    {
      id: "derivation",
      label: "Fonction dérivée",
      short: "Dérivée",
      remediation: {
        notion: "Fonction dérivée : dérivée d'un produit et d'un quotient",
        goal: "Dériver 8 fonctions (produits, quotients) en nommant la règle utilisée",
      },
    },
    {
      id: "etude",
      label: "Exemples d'étude de fonctions",
      short: "Étude",
      remediation: {
        notion: "Étude de fonctions : signe de la dérivée, variations et extremums",
        goal: "Dresser le tableau de variations de 4 fonctions et lire leurs extremums",
      },
    },
    {
      id: "suites",
      label: "Suites réelles",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : terme général arithmétique, somme géométrique",
        goal: "Calculer 6 termes et 4 sommes de suites arithmétiques et géométriques",
      },
    },
    {
      id: "limites_suites",
      label: "Limites des suites réelles",
      short: "Lim. suites",
      remediation: {
        notion: "Limites de suites : quotient de polynômes en n et suites géométriques",
        goal: "Déterminer la limite de 6 suites en justifiant la méthode",
      },
    },
    {
      id: "complexes",
      label: "Nombres complexes",
      short: "Complexes",
      remediation: {
        notion: "Nombres complexes : forme algébrique, i² = −1 et module",
        goal: "Calculer 6 produits et modules de nombres complexes",
      },
    },
    {
      id: "denombrement",
      label: "Dénombrement",
      short: "Dénombr.",
      remediation: {
        notion: "Dénombrement : arrangements, permutations et combinaisons",
        goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
      },
    },
    {
      id: "divisibilite",
      label: "Divisibilité dans ℕ",
      short: "Divisibilité",
      remediation: {
        notion: "Divisibilité dans ℕ : division euclidienne et PGCD",
        goal: "Déterminer 5 restes et 5 PGCD avec l'algorithme d'Euclide",
      },
    },
  ],
  questions: [
    // ----- Fonction dérivée -----
    mcq(
      "mt2-D1",
      "derivation",
      "Dérive un produit de deux fonctions",
      "Soit $f(x)=(x^2+1)(3x-2)$. Sa dérivée est :",
      "$f'(x)=9x^2-4x+3$",
      [
        ["$f'(x)=6x$", "derivee_regles"],
        ["$f'(x)=9x^2-4x-2$", "derivee_regles"],
        ["$f'(x)=6x^2-4x+3$", "derivee_regles"],
      ]
    ),
    mcq(
      "mt2-D2",
      "derivation",
      "Dérive un quotient de deux fonctions",
      "Soit $f(x)=\\dfrac{x+1}{x-1}$ sur $\\mathbb{R}\\setminus\\{1\\}$. Sa dérivée est :",
      "$f'(x)=\\dfrac{-2}{(x-1)^2}$",
      [
        ["$f'(x)=\\dfrac{2}{(x-1)^2}$", "derivee_regles"],
        ["$f'(x)=1$", "derivee_regles"],
        ["$f'(x)=\\dfrac{-2}{x-1}$", "derivee_regles"],
      ]
    ),

    // ----- Étude de fonctions -----
    mcq(
      "mt2-E1",
      "etude",
      "Détermine un intervalle de décroissance",
      "La fonction $f(x)=x^3-3x$ est décroissante sur :",
      "$[-1\\,;1]$",
      [
        ["$]-\\infty\\,;-1]\\cup[1\\,;+\\infty[$", "etude_fonction"],
        ["$[0\\,;+\\infty[$", "etude_fonction"],
        ["$\\mathbb{R}$", "etude_fonction"],
      ]
    ),
    mcq(
      "mt2-E2",
      "etude",
      "Détermine la valeur d'un extremum",
      "Le minimum de $f(x)=x^2-4x+1$ sur $\\mathbb{R}$ vaut :",
      "$-3$",
      [
        ["$2$", "etude_fonction"],
        ["$1$", "etude_fonction"],
        ["$-4$", "etude_fonction"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "mt2-S1",
      "suites",
      "Calcule un terme d'une suite arithmétique (premier terme $u_1$)",
      "Soit $(u_n)_{n\\ge1}$ la suite arithmétique de premier terme $u_1=10$ et de raison $-2$. Alors $u_8=$",
      "$-4$",
      [
        ["$-6$", "suites"],
        ["$-14$", "suites"],
        ["$24$", "suites"],
      ]
    ),
    mcq(
      "mt2-S2",
      "suites",
      "Calcule la somme de termes d'une suite géométrique",
      "La somme $1+2+4+8+16+32$ vaut :",
      "$63$",
      [
        ["$64$", "suites"],
        ["$62$", "suites"],
        ["$31$", "suites"],
      ]
    ),

    // ----- Limites des suites -----
    mcq(
      "mt2-L1",
      "limites_suites",
      "Calcule la limite d'un quotient de polynômes en $n$",
      "$\\displaystyle\\lim_{n\\to+\\infty}\\dfrac{3n+1}{n+2}=$",
      "$3$",
      [
        ["$+\\infty$", "limites_suites"],
        ["$\\tfrac12$", "limites_suites"],
        ["$0$", "limites_suites"],
      ]
    ),
    mcq(
      "mt2-L2",
      "limites_suites",
      "Détermine le comportement d'une suite géométrique",
      "La suite $u_n=\\left(\\dfrac23\\right)^n$ :",
      "converge vers $0$",
      [
        ["converge vers $\\dfrac23$", "limites_suites"],
        ["diverge vers $+\\infty$", "limites_suites"],
        ["converge vers $1$", "limites_suites"],
      ]
    ),

    // ----- Nombres complexes -----
    mcq(
      "mt2-C1",
      "complexes",
      "Calcule un produit de nombres complexes",
      "$(2+3i)(1-i)=$",
      "$5+i$",
      [
        ["$-1+i$", "complexes"],
        ["$2-3i$", "complexes"],
        ["$5-5i$", "complexes"],
      ]
    ),
    mcq(
      "mt2-C2",
      "complexes",
      "Calcule le module d'un nombre complexe",
      "Le module de $z=3-4i$ est :",
      "$5$",
      [
        ["$7$", "complexes"],
        ["$25$", "complexes"],
        ["$1$", "complexes"],
      ]
    ),

    // ----- Dénombrement -----
    mcq(
      "mt2-N1",
      "denombrement",
      "Dénombre des arrangements (ordre important, sans répétition)",
      "Combien de nombres de $3$ chiffres distincts peut-on former avec les chiffres $1,2,3,4,5$ ?",
      "$60$",
      [
        ["$125$", "denombrement"],
        ["$10$", "denombrement"],
        ["$15$", "denombrement"],
      ]
    ),
    mcq(
      "mt2-N2",
      "denombrement",
      "Dénombre des combinaisons (ordre sans importance)",
      "De combien de façons peut-on choisir un comité de $3$ élèves parmi $8$ ?",
      "$56$",
      [
        ["$336$", "denombrement"],
        ["$24$", "denombrement"],
        ["$512$", "denombrement"],
      ]
    ),

    // ----- Divisibilité dans N -----
    mcq(
      "mt2-V1",
      "divisibilite",
      "Détermine un reste dans une division euclidienne",
      "Si $a=7q+3$ et $b=7q'+5$, le reste de la division euclidienne de $a+b$ par $7$ est :",
      "$1$",
      [
        ["$8$", "divisibilite"],
        ["$2$", "divisibilite"],
        ["$15$", "divisibilite"],
      ]
    ),
    mcq(
      "mt2-V2",
      "divisibilite",
      "Calcule un PGCD par l'algorithme d'Euclide",
      "Le PGCD de $84$ et $36$ est :",
      "$12$",
      [
        ["$6$", "divisibilite"],
        ["$4$", "divisibilite"],
        ["$36$", "divisibilite"],
      ]
    ),
  ],
};

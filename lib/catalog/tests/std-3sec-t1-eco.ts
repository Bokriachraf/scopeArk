import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** Matrice 2×2 en LaTeX (sans les $). */
const M = (a: number, b: number, c: number, d: number) =>
  `\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}`;

/** 3ème année secondaire · Économie et gestion · 1er trimestre */
export const std3Eco: TestDefinition = {
  id: "std-3sec-t1-eco",
  countries: ["standard"],
  contexte: "3ème année secondaire · Économie et gestion · 1er trimestre",
  domains: [
    {
      id: "systemes",
      label: "Systèmes d'équations et d'inéquations linéaires",
      short: "Systèmes",
      remediation: {
        notion: "Systèmes linéaires : résolution et vérification dans chaque équation",
        goal: "Résoudre 5 systèmes et tester 4 points dans des inéquations",
      },
    },
    {
      id: "programmation",
      label: "Programmation linéaire",
      short: "Prog. linéaire",
      remediation: {
        notion: "Programmation linéaire : polygone des contraintes et évaluation aux sommets",
        goal: "Résoudre 3 problèmes d'optimisation en évaluant la fonction à chaque sommet",
      },
    },
    {
      id: "matrices",
      label: "Matrices",
      short: "Matrices",
      remediation: {
        notion: "Matrices : addition, produit par un réel et produit matriciel",
        goal: "Effectuer 6 opérations sur des matrices 2×2",
      },
    },
    {
      id: "suites",
      label: "Suites arithmétiques et géométriques",
      short: "Suites",
      remediation: {
        notion: "Suites arithmétiques et géométriques : terme général et évolution en pourcentage",
        goal: "Résoudre 5 problèmes d'évolution (capital, loyer, production)",
      },
    },
    {
      id: "fonctions",
      label: "Généralités sur les fonctions",
      short: "Fonctions",
      remediation: {
        notion: "Généralités sur les fonctions : image d'un nombre et domaine de définition",
        goal: "Calculer 6 images et déterminer 4 domaines de définition",
      },
    },
  ],
  questions: [
    // ----- Systèmes linéaires -----
    mcq(
      "g-S1",
      "systemes",
      "Résout un système de deux équations linéaires",
      "Résous le système $\\begin{cases}2x+y=7\\\\x-y=2\\end{cases}$.",
      "$x=3$ et $y=1$",
      [
        ["$x=2$ et $y=3$", "systemes_lineaires"],
        ["$x=4$ et $y=-1$", "systemes_lineaires"],
        ["$x=1$ et $y=5$", "systemes_lineaires"],
      ]
    ),
    mcq(
      "g-S2",
      "systemes",
      "Teste un point dans une inéquation à deux variables",
      "Lequel de ces points vérifie l'inéquation $2x+y\\le4$ ?",
      "$(1\\,;1)$",
      [
        ["$(3\\,;1)$", "inequations_lineaires"],
        ["$(2\\,;1)$", "inequations_lineaires"],
        ["$(0\\,;5)$", "inequations_lineaires"],
      ]
    ),

    // ----- Programmation linéaire -----
    mcq(
      "g-P1",
      "programmation",
      "Optimise une fonction économique sous contraintes",
      "On veut maximiser $Z=3x+2y$ sous les contraintes $x+y\\le4$, $x\\ge0$ et $y\\ge0$. La valeur maximale de $Z$ est :",
      "$12$",
      [
        ["$8$", "programmation_lineaire"],
        ["$20$", "programmation_lineaire"],
        ["$4$", "programmation_lineaire"],
      ]
    ),
    mcq(
      "g-P2",
      "programmation",
      "Sait où se trouve la solution optimale",
      "Pour un problème de programmation linéaire, la solution optimale (si elle existe) se trouve :",
      "en un sommet du polygone des contraintes",
      [
        ["au centre du polygone des contraintes", "programmation_lineaire"],
        ["toujours sur l'axe des abscisses", "programmation_lineaire"],
        ["en dehors du polygone des contraintes", "programmation_lineaire"],
      ]
    ),

    // ----- Matrices -----
    mcq(
      "g-M1",
      "matrices",
      "Calcule un produit de deux matrices",
      `Soit $A=${M(1, 2, 3, 4)}$ et $B=${M(0, 1, 1, 0)}$. Alors $A\\times B=$`,
      `$${M(2, 1, 4, 3)}$`,
      [
        [`$${M(0, 2, 3, 0)}$`, "matrices"],
        [`$${M(3, 4, 1, 2)}$`, "matrices"],
        [`$${M(1, 3, 4, 4)}$`, "matrices"],
      ]
    ),
    mcq(
      "g-M2",
      "matrices",
      "Multiplie une matrice par un réel",
      `Soit $A=${M(1, 2, 3, 4)}$. Alors $2A=$`,
      `$${M(2, 4, 6, 8)}$`,
      [
        [`$${M(2, 2, 3, 4)}$`, "matrices"],
        [`$${M(1, 4, 3, 8)}$`, "matrices"],
        [`$${M(3, 4, 5, 6)}$`, "matrices"],
      ]
    ),

    // ----- Suites -----
    mcq(
      "g-U1",
      "suites",
      "Calcule un terme d'une suite arithmétique",
      "Un loyer de $5$ augmente de $3$ chaque année : $u_0=5$ et $u_{n+1}=u_n+3$. Alors $u_4=$",
      "$17$",
      [
        ["$20$", "suites"],
        ["$15$", "suites"],
        ["$12$", "suites"],
      ]
    ),
    mcq(
      "g-U2",
      "suites",
      "Modélise une évolution en pourcentage par une suite géométrique",
      "Un capital de $100$ augmente de $10\\,\\%$ par an. Après $2$ ans, il vaut :",
      "$121$",
      [
        ["$120$", "suites"],
        ["$110$", "suites"],
        ["$122$", "suites"],
      ]
    ),

    // ----- Fonctions -----
    mcq(
      "g-F1",
      "fonctions",
      "Calcule l'image d'un nombre par une fonction de coût",
      "Le coût de production de $x$ articles est $C(x)=2x+50$. Pour $x=10$, le coût vaut :",
      "$70$",
      [
        ["$52$", "substitution_calcul"],
        ["$60$", "substitution_calcul"],
        ["$250$", "substitution_calcul"],
      ]
    ),
    mcq(
      "g-F2",
      "fonctions",
      "Détermine le domaine de définition d'une fonction rationnelle",
      "Quel est le domaine de définition de $f(x)=\\dfrac{1}{x-4}$ ?",
      "$\\mathbb{R}\\setminus\\{4\\}$",
      [
        ["$\\mathbb{R}\\setminus\\{-4\\}$", "domaine_definition"],
        ["$\\mathbb{R}$", "domaine_definition"],
        ["$]4\\,;+\\infty[$", "domaine_definition"],
      ]
    ),
  ],
};

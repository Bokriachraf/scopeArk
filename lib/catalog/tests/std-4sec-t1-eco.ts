import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** Matrice 2×2 en LaTeX (sans les $). */
const M = (a: number, b: number, c: number, d: number) =>
  `\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}`;

/** 4ème année secondaire · Économie et gestion · 1er trimestre */
export const std4Eco: TestDefinition = {
  id: "std-4sec-t1-eco",
  countries: ["standard"],
  contexte: "4ème année secondaire · Économie et gestion · 1er trimestre",
  domains: [
    {
      id: "limites",
      label: "Limites et continuité",
      short: "Lim. / cont.",
      remediation: {
        notion: "Limites et continuité : limites en l'infini et raccordement en un point",
        goal: "Calculer 6 limites et déterminer 4 paramètres de raccordement",
      },
    },
    {
      id: "derivation",
      label: "Dérivation (coût marginal, recette)",
      short: "Dérivation",
      remediation: {
        notion: "Dérivation appliquée à l'économie : coût marginal et recette maximale",
        goal: "Calculer 4 coûts marginaux et déterminer la recette maximale de 3 situations",
      },
    },
    {
      id: "primitives",
      label: "Primitives",
      short: "Primitives",
      remediation: {
        notion: "Primitives : formules usuelles et condition initiale",
        goal: "Déterminer 8 primitives, dont 3 avec une condition initiale",
      },
    },
    {
      id: "matrices",
      label: "Matrices",
      short: "Matrices",
      remediation: {
        notion: "Matrices 2×2 : déterminant et matrice inverse",
        goal: "Calculer 6 déterminants et 4 inverses de matrices 2×2",
      },
    },
    {
      id: "systemes",
      label: "Systèmes d'équations linéaires",
      short: "Systèmes",
      remediation: {
        notion: "Systèmes linéaires : résolution, vérification et écriture matricielle AX = B",
        goal: "Résoudre 5 systèmes et les écrire sous forme matricielle",
      },
    },
  ],
  questions: [
    // ----- Limites et continuité -----
    mcq(
      "g4-L1",
      "limites",
      "Calcule la limite d'une fonction homographique en l'infini",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{3x+1}{x-2}=$",
      "$3$",
      [
        ["$1$", "limites"],
        ["$-\\dfrac12$", "limites"],
        ["$+\\infty$", "limites"],
      ]
    ),
    mcq(
      "g4-L2",
      "limites",
      "Détermine un paramètre pour assurer la continuité",
      "Soit $f(x)=2x+1$ si $x\\le1$ et $f(x)=ax-1$ si $x>1$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?",
      "$a=4$",
      [
        ["$a=2$", "continuite"],
        ["$a=3$", "continuite"],
        ["$a=-2$", "continuite"],
      ]
    ),

    // ----- Dérivation -----
    mcq(
      "g4-D1",
      "derivation",
      "Calcule un coût marginal",
      "Le coût total est $C(x)=0{,}1x^3-2x^2+15x$. Le coût marginal $C'(10)$ vaut :",
      "$5$",
      [
        ["$50$", "fonction_economique"],
        ["$-5$", "fonction_economique"],
        ["$15$", "fonction_economique"],
      ]
    ),
    mcq(
      "g4-D2",
      "derivation",
      "Détermine la quantité qui maximise une recette",
      "La recette est $R(x)=40x-x^2$. La quantité $x$ qui maximise la recette est :",
      "$20$",
      [
        ["$40$", "fonction_economique"],
        ["$400$", "fonction_economique"],
        ["$10$", "fonction_economique"],
      ]
    ),

    // ----- Primitives -----
    mcq(
      "g4-P1",
      "primitives",
      "Détermine une primitive d'un polynôme",
      "Une primitive de $f(x)=3x^2-4x+1$ est :",
      "$F(x)=x^3-2x^2+x$",
      [
        ["$F(x)=6x-4$", "primitives"],
        ["$F(x)=x^3-4x^2+x$", "primitives"],
        ["$F(x)=3x^3-2x^2+x$", "primitives"],
      ]
    ),
    mcq(
      "g4-P2",
      "primitives",
      "Détermine la primitive qui vérifie une condition initiale",
      "La primitive $F$ de $f(x)=2x+3$ telle que $F(0)=0$ est :",
      "$F(x)=x^2+3x$",
      [
        ["$F(x)=x^2+3x+1$", "primitives"],
        ["$F(x)=2x^2+3x$", "primitives"],
        ["$F(x)=2$", "primitives"],
      ]
    ),

    // ----- Matrices -----
    mcq(
      "g4-M1",
      "matrices",
      "Calcule le déterminant d'une matrice 2×2",
      `Le déterminant de $A=${M(2, 1, 1, 1)}$ est :`,
      "$1$",
      [
        ["$3$", "matrices"],
        ["$0$", "matrices"],
        ["$-1$", "matrices"],
      ]
    ),
    mcq(
      "g4-M2",
      "matrices",
      "Détermine la matrice inverse d'une matrice 2×2",
      `Soit $A=${M(2, 1, 1, 1)}$ (de déterminant $1$). Son inverse $A^{-1}$ est :`,
      `$${M(1, -1, -1, 2)}$`,
      [
        [`$${M(1, 1, 1, 2)}$`, "matrices"],
        [`$${M(2, -1, -1, 1)}$`, "matrices"],
        [`$${M(-1, 1, 1, -2)}$`, "matrices"],
      ]
    ),

    // ----- Systèmes linéaires -----
    mcq(
      "g4-S1",
      "systemes",
      "Résout un système de deux équations linéaires",
      "Résous le système $\\begin{cases}2x+y=5\\\\x+y=3\\end{cases}$.",
      "$x=2$ et $y=1$",
      [
        ["$x=1$ et $y=2$", "systemes_lineaires"],
        ["$x=3$ et $y=-1$", "systemes_lineaires"],
        ["$x=0$ et $y=5$", "systemes_lineaires"],
      ]
    ),
    mcq(
      "g4-S2",
      "systemes",
      "Écrit un système sous forme matricielle",
      "Le système $\\begin{cases}x+2y=4\\\\3x-y=5\\end{cases}$ s'écrit $AX=B$ avec $X=\\begin{pmatrix}x\\\\y\\end{pmatrix}$ et $A=$",
      `$${M(1, 2, 3, -1)}$`,
      [
        [`$${M(1, 3, 2, -1)}$`, "matrices"],
        [`$${M(1, 2, -1, 3)}$`, "matrices"],
        [`$${M(4, 2, 5, -1)}$`, "matrices"],
      ]
    ),
  ],
};

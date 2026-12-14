import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 4ème année secondaire · Sciences techniques · 1er trimestre */
export const std4Tech: TestDefinition = {
  id: "std-4sec-t1-tech",
  countries: ["standard"],
  contexte: "4ème année secondaire · Sciences techniques · 1er trimestre",
  domains: [
    {
      id: "limites",
      label: "Limites et continuité",
      short: "Limites",
      remediation: {
        notion: "Limites et continuité : limites avec radicaux et raccordement en un point",
        goal: "Calculer 6 limites avec expression conjuguée et étudier 3 raccordements",
      },
    },
    {
      id: "derivabilite",
      label: "Dérivabilité et fonctions réciproques",
      short: "Dérivabilité",
      remediation: {
        notion: "Dérivabilité et réciproques : dérivée d'une composée et dérivée de f⁻¹",
        goal: "Dériver 6 fonctions composées et calculer 4 dérivées de fonctions réciproques",
      },
    },
    {
      id: "etude",
      label: "Étude de fonctions (début)",
      short: "Étude",
      remediation: {
        notion: "Étude de fonctions : sens de variation et asymptotes",
        goal: "Étudier les variations et les asymptotes de 4 fonctions",
      },
    },
    {
      id: "complexes",
      label: "Nombres complexes",
      short: "Complexes",
      remediation: {
        notion: "Nombres complexes : calculs en forme algébrique et module d'un quotient",
        goal: "Calculer 8 carrés, produits et modules de nombres complexes",
      },
    },
    {
      id: "equations",
      label: "Équations à coefficients complexes",
      short: "Éq. complexes",
      remediation: {
        notion: "Équations dans ℂ : discriminant négatif et équations du premier degré à coefficients complexes",
        goal: "Résoudre 6 équations dans ℂ et vérifier chaque solution",
      },
    },
  ],
  questions: [
    // ----- Limites et continuité -----
    mcq(
      "t4-L1",
      "limites",
      "Lève une forme indéterminée avec une racine carrée",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+1}-x\\right)=$",
      "$0$",
      [
        ["$1$", "limites"],
        ["$+\\infty$", "limites"],
        ["$\\dfrac12$", "limites"],
      ]
    ),
    mcq(
      "t4-L2",
      "limites",
      "Détermine la valeur qui rend une fonction continue en un point",
      "Soit $f(x)=\\dfrac{\\sqrt{x+1}-2}{x-3}$ pour $x\\neq3$ et $f(3)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $3$ ?",
      "$a=\\dfrac14$",
      [
        ["$a=0$", "continuite"],
        ["$a=\\dfrac12$", "continuite"],
        ["$a=4$", "continuite"],
      ]
    ),

    // ----- Dérivabilité et fonctions réciproques -----
    mcq(
      "t4-D1",
      "derivabilite",
      "Dérive une fonction composée avec une racine",
      "La dérivée de $f(x)=\\sqrt{3x+1}$ est :",
      "$f'(x)=\\dfrac{3}{2\\sqrt{3x+1}}$",
      [
        ["$f'(x)=\\dfrac{1}{2\\sqrt{3x+1}}$", "derivee_regles"],
        ["$f'(x)=\\dfrac{3}{\\sqrt{3x+1}}$", "derivee_regles"],
        ["$f'(x)=\\dfrac{3}{2\\sqrt{x}}$", "derivee_regles"],
      ]
    ),
    mcq(
      "t4-D2",
      "derivabilite",
      "Calcule la dérivée d'une fonction réciproque",
      "Soit $f(x)=x^2+x$ sur $[0\\,;+\\infty[$ (bijective), avec $f(2)=6$. Alors $(f^{-1})'(6)=$",
      "$\\dfrac15$",
      [
        ["$5$", "fonctions_reciproques"],
        ["$\\dfrac16$", "fonctions_reciproques"],
        ["$\\dfrac1{13}$", "fonctions_reciproques"],
      ]
    ),

    // ----- Étude de fonctions -----
    mcq(
      "t4-E1",
      "etude",
      "Détermine le sens de variation d'une fonction polynôme",
      "La fonction $f(x)=x^3-3x^2$ est décroissante sur :",
      "$[0\\,;2]$",
      [
        ["$]-\\infty\\,;0]\\cup[2\\,;+\\infty[$", "etude_fonction"],
        ["$[-2\\,;0]$", "etude_fonction"],
        ["$[2\\,;+\\infty[$", "etude_fonction"],
      ]
    ),
    mcq(
      "t4-E2",
      "etude",
      "Détermine les asymptotes d'une fonction homographique",
      "La courbe de $f(x)=\\dfrac{2x}{x-1}$ admet pour asymptotes les droites :",
      "$x=1$ et $y=2$",
      [
        ["$x=2$ et $y=1$", "asymptote"],
        ["$x=1$ et $y=0$", "asymptote"],
        ["$x=-1$ et $y=2$", "asymptote"],
      ]
    ),

    // ----- Nombres complexes -----
    mcq(
      "t4-C1",
      "complexes",
      "Calcule le carré d'un nombre complexe",
      "$(1+2i)^2=$",
      "$-3+4i$",
      [
        ["$5+4i$", "complexes"],
        ["$1+4i$", "complexes"],
        ["$-3-4i$", "complexes"],
      ]
    ),
    mcq(
      "t4-C2",
      "complexes",
      "Calcule le module d'un quotient de nombres complexes",
      "Le module de $\\dfrac{3+4i}{1+i}$ est :",
      "$\\dfrac{5\\sqrt2}{2}$",
      [
        ["$\\dfrac52$", "complexes"],
        ["$5\\sqrt2$", "complexes"],
        ["$\\dfrac{7}{\\sqrt2}$", "complexes"],
      ]
    ),

    // ----- Équations à coefficients complexes -----
    mcq(
      "t4-Q1",
      "equations",
      "Résout une équation du second degré à discriminant négatif",
      "Les solutions dans $\\mathbb{C}$ de $z^2+2z+5=0$ sont :",
      "$-1+2i$ et $-1-2i$",
      [
        ["$1+2i$ et $1-2i$", "equations_complexes"],
        ["$-1+4i$ et $-1-4i$", "equations_complexes"],
        ["$-2+4i$ et $-2-4i$", "equations_complexes"],
      ]
    ),
    mcq(
      "t4-Q2",
      "equations",
      "Résout une équation du premier degré à coefficients complexes",
      "La solution de $(2+i)z=5$ est :",
      "$z=2-i$",
      [
        ["$z=2+i$", "equations_complexes"],
        ["$z=\\dfrac52+i$", "equations_complexes"],
        ["$z=-2+i$", "equations_complexes"],
      ]
    ),
  ],
};

import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 4ème année secondaire · Mathématiques · 1er trimestre */
export const std4Math: TestDefinition = {
  id: "std-4sec-t1-math",
  countries: ["standard"],
  contexte: "4ème année secondaire · Mathématiques · 1er trimestre",
  domains: [
    {
      id: "continuite_limites",
      label: "Continuité et limites",
      short: "Cont. / limites",
      remediation: {
        notion: "Continuité et limites : théorème des valeurs intermédiaires, limites avec radicaux",
        goal: "Appliquer le TVI dans 4 exercices et calculer 6 limites avec expression conjuguée",
      },
    },
    {
      id: "suites",
      label: "Suites réelles",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : convergence d'une suite monotone et limite d'une suite récurrente",
        goal: "Déterminer la limite de 5 suites définies par récurrence",
      },
    },
    {
      id: "derivabilite",
      label: "Dérivabilité",
      short: "Dérivabilité",
      remediation: {
        notion: "Dérivabilité : dérivée d'une fonction composée et dérivabilité en un point",
        goal: "Dériver 8 fonctions composées et étudier la dérivabilité de 3 fonctions",
      },
    },
    {
      id: "reciproques",
      label: "Fonctions réciproques",
      short: "Réciproques",
      remediation: {
        notion: "Fonctions réciproques : dérivée de f⁻¹ et symétrie des courbes",
        goal: "Calculer 5 dérivées de fonctions réciproques",
      },
    },
    {
      id: "complexes",
      label: "Nombres complexes",
      short: "Complexes",
      remediation: {
        notion: "Nombres complexes : forme trigonométrique et équations du second degré dans ℂ",
        goal: "Écrire 6 complexes sous forme trigonométrique et résoudre 4 équations dans ℂ",
      },
    },
    {
      id: "isometries",
      label: "Isométries du plan",
      short: "Isométries",
      remediation: {
        notion: "Isométries du plan : symétries, translations, rotations et leur composition",
        goal: "Reconnaître 8 isométries et déterminer 4 composées",
      },
    },
    {
      id: "deplacements",
      label: "Déplacements et antidéplacements",
      short: "Dépl. / antid.",
      remediation: {
        notion: "Déplacements et antidéplacements : conservation de l'orientation des angles",
        goal: "Classer 8 transformations en déplacement ou antidéplacement",
      },
    },
  ],
  questions: [
    // ----- Continuité et limites -----
    mcq(
      "m4-C1",
      "continuite_limites",
      "Applique le théorème des valeurs intermédiaires",
      "Soit $f$ une fonction continue sur $[0\\,;2]$ telle que $f(0)=-1$ et $f(2)=3$. Alors l'équation $f(x)=0$ admet :",
      "au moins une solution dans $]0\\,;2[$",
      [
        ["exactement une solution dans $]0\\,;2[$", "continuite"],
        ["aucune solution dans $]0\\,;2[$", "continuite"],
        ["une infinité de solutions dans $]0\\,;2[$", "continuite"],
      ]
    ),
    mcq(
      "m4-C2",
      "continuite_limites",
      "Lève une forme indéterminée avec une racine carrée",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+x}-x\\right)=$",
      "$\\dfrac12$",
      [
        ["$0$", "limites"],
        ["$+\\infty$", "limites"],
        ["$1$", "limites"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "m4-S1",
      "suites",
      "Détermine la limite d'une suite récurrente",
      "Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\\dfrac12u_n+1$. Si $(u_n)$ converge, sa limite est :",
      "$2$",
      [
        ["$1$", "limites_suites"],
        ["$0$", "limites_suites"],
        ["$\\dfrac12$", "limites_suites"],
      ]
    ),
    mcq(
      "m4-S2",
      "suites",
      "Connaît le théorème de convergence monotone",
      "Une suite croissante et majorée est :",
      "convergente",
      [
        ["divergente vers $+\\infty$", "suites"],
        ["constante", "suites"],
        ["bornée mais pas forcément convergente", "suites"],
      ]
    ),

    // ----- Dérivabilité -----
    mcq(
      "m4-D1",
      "derivabilite",
      "Dérive une fonction composée avec une racine",
      "La dérivée de $f(x)=\\sqrt{x^2+1}$ est :",
      "$f'(x)=\\dfrac{x}{\\sqrt{x^2+1}}$",
      [
        ["$f'(x)=\\dfrac{1}{2\\sqrt{x^2+1}}$", "derivee_regles"],
        ["$f'(x)=\\dfrac{2x}{\\sqrt{x^2+1}}$", "derivee_regles"],
        ["$f'(x)=\\dfrac{x}{x^2+1}$", "derivee_regles"],
      ]
    ),
    mcq(
      "m4-D2",
      "derivabilite",
      "Étudie la dérivabilité d'une fonction racine en $0$",
      "La fonction $f(x)=\\sqrt{x}$ en $0$ :",
      "n'est pas dérivable (demi-tangente verticale)",
      [
        ["est dérivable et $f'(0)=0$", "derivation"],
        ["est dérivable et $f'(0)=1$", "derivation"],
        ["est dérivable et $f'(0)=\\dfrac12$", "derivation"],
      ]
    ),

    // ----- Fonctions réciproques -----
    mcq(
      "m4-R1",
      "reciproques",
      "Calcule la dérivée d'une fonction réciproque",
      "Soit $f(x)=x^3+x$, bijective de $\\mathbb{R}$ sur $\\mathbb{R}$ (on a $f(1)=2$). Alors $(f^{-1})'(2)=$",
      "$\\dfrac14$",
      [
        ["$4$", "fonctions_reciproques"],
        ["$\\dfrac12$", "fonctions_reciproques"],
        ["$\\dfrac1{13}$", "fonctions_reciproques"],
      ]
    ),
    mcq(
      "m4-R2",
      "reciproques",
      "Connaît la symétrie entre une fonction et sa réciproque",
      "Dans un repère orthonormé, la courbe de $f^{-1}$ est la symétrique de celle de $f$ par rapport à :",
      "la droite d'équation $y=x$",
      [
        ["l'axe des abscisses", "fonctions_reciproques"],
        ["l'axe des ordonnées", "fonctions_reciproques"],
        ["l'origine du repère", "fonctions_reciproques"],
      ]
    ),

    // ----- Nombres complexes -----
    mcq(
      "m4-N1",
      "complexes",
      "Écrit un nombre complexe sous forme trigonométrique",
      "La forme trigonométrique de $z=1+i$ est :",
      "$\\sqrt2\\left(\\cos\\dfrac{\\pi}{4}+i\\sin\\dfrac{\\pi}{4}\\right)$",
      [
        ["$2\\left(\\cos\\dfrac{\\pi}{4}+i\\sin\\dfrac{\\pi}{4}\\right)$", "complexes_trigo"],
        ["$\\sqrt2\\left(\\cos\\dfrac{\\pi}{2}+i\\sin\\dfrac{\\pi}{2}\\right)$", "complexes_trigo"],
        ["$\\sqrt2\\left(\\cos\\dfrac{3\\pi}{4}+i\\sin\\dfrac{3\\pi}{4}\\right)$", "complexes_trigo"],
      ]
    ),
    mcq(
      "m4-N2",
      "complexes",
      "Résout une équation dans $\\mathbb{C}$",
      "Les solutions dans $\\mathbb{C}$ de l'équation $z^2+4=0$ sont :",
      "$2i$ et $-2i$",
      [
        ["$2$ et $-2$", "equations_complexes"],
        ["$4i$ et $-4i$", "equations_complexes"],
        ["$i$ et $-i$", "equations_complexes"],
      ]
    ),

    // ----- Isométries du plan -----
    mcq(
      "m4-I1",
      "isometries",
      "Reconnaît une transformation qui n'est pas une isométrie",
      "Laquelle de ces transformations n'est PAS une isométrie ?",
      "l'homothétie de rapport $2$",
      [
        ["la symétrie orthogonale", "isometries"],
        ["la rotation", "isometries"],
        ["la translation", "isometries"],
      ]
    ),
    mcq(
      "m4-I2",
      "isometries",
      "Détermine la composée de deux symétries orthogonales",
      "La composée de deux symétries orthogonales d'axes parallèles et distincts est :",
      "une translation",
      [
        ["une rotation", "isometries"],
        ["une symétrie centrale", "isometries"],
        ["l'identité", "isometries"],
      ]
    ),

    // ----- Déplacements et antidéplacements -----
    mcq(
      "m4-P1",
      "deplacements",
      "Définit un antidéplacement",
      "Un antidéplacement est une isométrie qui :",
      "change l'orientation des angles",
      [
        ["conserve l'orientation des angles", "isometries"],
        ["ne conserve pas les distances", "isometries"],
        ["est toujours une symétrie centrale", "isometries"],
      ]
    ),
    mcq(
      "m4-P2",
      "deplacements",
      "Détermine la nature de la composée de deux rotations",
      "La composée de deux rotations est :",
      "un déplacement",
      [
        ["un antidéplacement", "isometries"],
        ["une symétrie orthogonale", "isometries"],
        ["une homothétie", "isometries"],
      ]
    ),
  ],
};

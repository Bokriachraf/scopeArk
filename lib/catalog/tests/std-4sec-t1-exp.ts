import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 4ème année secondaire · Sciences expérimentales · 1er trimestre */
export const std4Exp: TestDefinition = {
  id: "std-4sec-t1-exp",
  countries: ["standard"],
  contexte: "4ème année secondaire · Sciences expérimentales · 1er trimestre",
  domains: [
    {
      id: "continuite_limites",
      label: "Continuité et limites",
      short: "Cont. / limites",
      remediation: {
        notion: "Continuité et limites : théorème des valeurs intermédiaires, limites usuelles",
        goal: "Appliquer le TVI dans 4 exercices et calculer 6 limites",
      },
    },
    {
      id: "suites",
      label: "Suites réelles",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : limites de suites et somme des termes d'une suite géométrique",
        goal: "Déterminer la limite de 6 suites et calculer 4 sommes géométriques",
      },
    },
    {
      id: "derivabilite",
      label: "Dérivabilité et fonctions réciproques",
      short: "Dérivabilité",
      remediation: {
        notion: "Dérivabilité et fonctions réciproques : dérivée d'une composée, dérivée de f⁻¹",
        goal: "Dériver 6 fonctions composées et calculer 4 dérivées de fonctions réciproques",
      },
    },
    {
      id: "c_algebrique",
      label: "Nombres complexes : forme algébrique",
      short: "C. algébrique",
      remediation: {
        notion: "Complexes : calculs en forme algébrique, quotient et conjugué",
        goal: "Calculer 8 quotients et produits de nombres complexes sans erreur de signe",
      },
    },
    {
      id: "c_trigo",
      label: "Nombres complexes : formes trigonométrique et exponentielle",
      short: "C. trigo / exp.",
      remediation: {
        notion: "Complexes : module, argument selon le quadrant, forme exponentielle",
        goal: "Écrire 6 complexes sous forme trigonométrique et exponentielle",
      },
    },
    {
      id: "c_equations",
      label: "Équations dans ℂ",
      short: "Éq. dans ℂ",
      remediation: {
        notion: "Équations dans ℂ : second degré à discriminant négatif et produit nul",
        goal: "Résoudre 6 équations dans ℂ et vérifier chaque solution",
      },
    },
  ],
  questions: [
    // ----- Continuité et limites -----
    mcq(
      "e4-C1",
      "continuite_limites",
      "Applique le théorème des valeurs intermédiaires (cas strictement monotone)",
      "Soit $f$ continue et strictement croissante sur $[0\\,;1]$, avec $f(0)=-2$ et $f(1)=5$. L'équation $f(x)=0$ admet :",
      "exactement une solution dans $]0\\,;1[$",
      [
        ["au moins deux solutions dans $]0\\,;1[$", "continuite"],
        ["aucune solution dans $]0\\,;1[$", "continuite"],
        ["une infinité de solutions dans $]0\\,;1[$", "continuite"],
      ]
    ),
    mcq(
      "e4-C2",
      "continuite_limites",
      "Calcule une limite trigonométrique usuelle",
      "$\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin 3x}{x}=$",
      "$3$",
      [
        ["$0$", "limites"],
        ["$1$", "limites"],
        ["$\\dfrac13$", "limites"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "e4-S1",
      "suites",
      "Calcule la limite d'une suite rationnelle en $n$",
      "$\\displaystyle\\lim_{n\\to+\\infty}\\dfrac{2n+1}{n+3}=$",
      "$2$",
      [
        ["$\\dfrac13$", "limites_suites"],
        ["$+\\infty$", "limites_suites"],
        ["$0$", "limites_suites"],
      ]
    ),
    mcq(
      "e4-S2",
      "suites",
      "Calcule la limite d'une somme géométrique",
      "Soit $(u_k)$ la suite géométrique de premier terme $u_0=8$ et de raison $\\dfrac12$. La limite de $\\displaystyle\\sum_{k=0}^{n}u_k$ quand $n\\to+\\infty$ est :",
      "$16$",
      [
        ["$8$", "suites"],
        ["$+\\infty$", "suites"],
        ["$4$", "suites"],
      ]
    ),

    // ----- Dérivabilité et fonctions réciproques -----
    mcq(
      "e4-D1",
      "derivabilite",
      "Dérive une puissance d'une expression (fonction composée)",
      "La dérivée de $f(x)=(2x+1)^3$ est :",
      "$f'(x)=6(2x+1)^2$",
      [
        ["$f'(x)=3(2x+1)^2$", "derivee_regles"],
        ["$f'(x)=6x^2$", "derivee_regles"],
        ["$f'(x)=3(2x+1)$", "derivee_regles"],
      ]
    ),
    mcq(
      "e4-D2",
      "derivabilite",
      "Calcule la dérivée d'une fonction réciproque",
      "Soit $f(x)=x^3$. Alors $(f^{-1})'(8)=$",
      "$\\dfrac1{12}$",
      [
        ["$12$", "fonctions_reciproques"],
        ["$\\dfrac18$", "fonctions_reciproques"],
        ["$\\dfrac1{192}$", "fonctions_reciproques"],
      ]
    ),

    // ----- Complexes : forme algébrique -----
    mcq(
      "e4-A1",
      "c_algebrique",
      "Calcule un quotient de nombres complexes",
      "$\\dfrac{1+i}{1-i}=$",
      "$i$",
      [
        ["$1$", "complexes"],
        ["$-i$", "complexes"],
        ["$1+i$", "complexes"],
      ]
    ),
    mcq(
      "e4-A2",
      "c_algebrique",
      "Détermine le conjugué d'un nombre complexe",
      "Le conjugué de $z=3-2i$ est :",
      "$3+2i$",
      [
        ["$-3+2i$", "complexes"],
        ["$-3-2i$", "complexes"],
        ["$2-3i$", "complexes"],
      ]
    ),

    // ----- Complexes : trigonométrique et exponentielle -----
    mcq(
      "e4-T1",
      "c_trigo",
      "Lit la partie réelle d'un nombre sous forme exponentielle",
      "Soit $z=2e^{i\\pi/3}$. La partie réelle de $z$ est :",
      "$1$",
      [
        ["$\\sqrt3$", "complexes_trigo"],
        ["$2$", "complexes_trigo"],
        ["$\\dfrac12$", "complexes_trigo"],
      ]
    ),
    mcq(
      "e4-T2",
      "c_trigo",
      "Détermine l'argument d'un nombre complexe selon son quadrant",
      "Un argument de $z=-1+i$ est :",
      "$\\dfrac{3\\pi}{4}$",
      [
        ["$\\dfrac{\\pi}{4}$", "complexes_trigo"],
        ["$-\\dfrac{\\pi}{4}$", "complexes_trigo"],
        ["$\\dfrac{5\\pi}{4}$", "complexes_trigo"],
      ]
    ),

    // ----- Équations dans C -----
    mcq(
      "e4-Q1",
      "c_equations",
      "Résout une équation du second degré à discriminant négatif",
      "Les solutions dans $\\mathbb{C}$ de $z^2-2z+5=0$ sont :",
      "$1+2i$ et $1-2i$",
      [
        ["$-1+2i$ et $-1-2i$", "equations_complexes"],
        ["$1+4i$ et $1-4i$", "equations_complexes"],
        ["$2+i$ et $2-i$", "equations_complexes"],
      ]
    ),
    mcq(
      "e4-Q2",
      "c_equations",
      "Résout une équation produit dans $\\mathbb{C}$",
      "Les solutions de $(z-1)(z+2i)=0$ sont :",
      "$z=1$ ou $z=-2i$",
      [
        ["$z=-1$ ou $z=2i$", "equations_complexes"],
        ["$z=1$ ou $z=2i$", "equations_complexes"],
        ["$z=-1$ ou $z=-2i$", "equations_complexes"],
      ]
    ),
  ],
};

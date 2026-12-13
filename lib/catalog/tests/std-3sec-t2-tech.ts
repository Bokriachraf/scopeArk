import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences techniques · 2ème trimestre */
export const std3T2Tech: TestDefinition = {
  id: "std-3sec-t2-tech",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences techniques · 2ème trimestre",
  domains: [
    {
      id: "derivation",
      label: "Dérivabilité et fonction dérivée",
      short: "Dérivée",
      remediation: {
        notion: "Fonction dérivée : polynômes et dérivée d'une fonction composée",
        goal: "Dériver 8 fonctions (polynômes, puissances d'une expression) en nommant la règle",
      },
    },
    {
      id: "etude",
      label: "Étude de fonctions",
      short: "Étude",
      remediation: {
        notion: "Étude de fonctions : tangente horizontale, signe de la dérivée et variations",
        goal: "Dresser le tableau de variations de 4 fonctions",
      },
    },
    {
      id: "circulaires",
      label: "Fonctions circulaires",
      short: "Circulaires",
      remediation: {
        notion: "Fonctions circulaires : valeurs remarquables et dérivées de sin et cos",
        goal: "Retrouver 8 valeurs remarquables et dériver 4 fonctions circulaires",
      },
    },
    {
      id: "suites",
      label: "Suites réelles",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : terme général arithmétique et géométrique",
        goal: "Calculer 6 termes de suites arithmétiques et géométriques",
      },
    },
    {
      id: "denombrement",
      label: "Dénombrement",
      short: "Dénombr.",
      remediation: {
        notion: "Dénombrement : choix avec ou sans répétition, avec ou sans ordre",
        goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
      },
    },
  ],
  questions: [
    // ----- Dérivabilité et fonction dérivée -----
    mcq(
      "t2-D1",
      "derivation",
      "Dérive une fonction polynôme",
      "La dérivée de $f(x)=2x^3-5x$ est :",
      "$f'(x)=6x^2-5$",
      [
        ["$f'(x)=6x^2-5x$", "derivation"],
        ["$f'(x)=2x^2-5$", "derivation"],
        ["$f'(x)=6x^2$", "derivation"],
      ]
    ),
    mcq(
      "t2-D2",
      "derivation",
      "Dérive une puissance d'une expression (fonction composée)",
      "La dérivée de $f(x)=(3x-1)^2$ est :",
      "$f'(x)=6(3x-1)$",
      [
        ["$f'(x)=2(3x-1)$", "derivee_regles"],
        ["$f'(x)=9x^2-1$", "derivee_regles"],
        ["$f'(x)=3(3x-1)$", "derivee_regles"],
      ]
    ),

    // ----- Étude de fonctions -----
    mcq(
      "t2-E1",
      "etude",
      "Trouve le point où la tangente est horizontale",
      "La courbe de $f(x)=x^2-4x+3$ admet une tangente horizontale au point d'abscisse :",
      "$2$",
      [
        ["$0$", "etude_fonction"],
        ["$-2$", "etude_fonction"],
        ["$4$", "etude_fonction"],
      ]
    ),
    mcq(
      "t2-E2",
      "etude",
      "Détermine les intervalles de croissance",
      "La fonction $f(x)=x^3-12x$ est croissante sur :",
      "$]-\\infty\\,;-2]$ et sur $[2\\,;+\\infty[$",
      [
        ["$[-2\\,;2]$", "etude_fonction"],
        ["$\\mathbb{R}$", "etude_fonction"],
        ["$[0\\,;+\\infty[$", "etude_fonction"],
      ]
    ),

    // ----- Fonctions circulaires -----
    mcq(
      "t2-C1",
      "circulaires",
      "Connaît les valeurs remarquables du sinus",
      "$\\sin\\dfrac{\\pi}{6}=$",
      "$\\dfrac12$",
      [
        ["$\\dfrac{\\sqrt3}{2}$", "trigonometrie"],
        ["$1$", "trigonometrie"],
        ["$\\dfrac{\\sqrt2}{2}$", "trigonometrie"],
      ]
    ),
    mcq(
      "t2-C2",
      "circulaires",
      "Dérive une fonction cosinus",
      "La dérivée de $f(x)=3\\cos x$ est :",
      "$f'(x)=-3\\sin x$",
      [
        ["$f'(x)=3\\sin x$", "fonctions_trigo"],
        ["$f'(x)=-3\\cos x$", "fonctions_trigo"],
        ["$f'(x)=-\\sin x$", "fonctions_trigo"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "t2-S1",
      "suites",
      "Calcule un terme d'une suite arithmétique (premier terme $u_1$)",
      "Soit $(u_n)_{n\\ge1}$ la suite arithmétique de premier terme $u_1=7$ et de raison $3$. Alors $u_{10}=$",
      "$34$",
      [
        ["$37$", "suites"],
        ["$30$", "suites"],
        ["$10$", "suites"],
      ]
    ),
    mcq(
      "t2-S2",
      "suites",
      "Calcule un terme d'une suite géométrique",
      "Soit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $3$. Alors $u_4=$",
      "$81$",
      [
        ["$12$", "suites"],
        ["$27$", "suites"],
        ["$243$", "suites"],
      ]
    ),

    // ----- Dénombrement -----
    mcq(
      "t2-N1",
      "denombrement",
      "Dénombre des choix avec répétition",
      "Combien de codes de $3$ chiffres (de $0$ à $9$) peut-on former, les répétitions étant autorisées ?",
      "$1\\,000$",
      [
        ["$720$", "denombrement"],
        ["$30$", "denombrement"],
        ["$120$", "denombrement"],
      ]
    ),
    mcq(
      "t2-N2",
      "denombrement",
      "Dénombre des choix ordonnés sans répétition",
      "On choisit un président et un secrétaire (deux postes différents) parmi $5$ personnes. Combien de choix possibles ?",
      "$20$",
      [
        ["$10$", "denombrement"],
        ["$25$", "denombrement"],
        ["$7$", "denombrement"],
      ]
    ),
  ],
};

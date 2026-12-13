import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences expérimentales · 2ème trimestre */
export const std3T2Exp: TestDefinition = {
  id: "std-3sec-t2-exp",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences expérimentales · 2ème trimestre",
  domains: [
    {
      id: "derivation",
      label: "Dérivabilité et fonction dérivée",
      short: "Dérivée",
      remediation: {
        notion: "Fonction dérivée : polynômes et quotients",
        goal: "Dériver 8 fonctions (polynômes, quotients) en nommant la règle utilisée",
      },
    },
    {
      id: "branches",
      label: "Étude de fonctions : branches infinies",
      short: "Branches inf.",
      remediation: {
        notion: "Branches infinies : asymptote oblique et branche parabolique",
        goal: "Déterminer la nature de la branche infinie de 5 courbes",
      },
    },
    {
      id: "trigo",
      label: "Fonctions trigonométriques",
      short: "Trigo",
      remediation: {
        notion: "Fonctions trigonométriques : dérivée de sin(ax) et période",
        goal: "Dériver et déterminer la période de 6 fonctions trigonométriques",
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
        notion: "Dénombrement : permutations, arrangements et combinaisons",
        goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
      },
    },
  ],
  questions: [
    // ----- Dérivabilité et fonction dérivée -----
    mcq(
      "e2-D1",
      "derivation",
      "Dérive une fonction polynôme",
      "La dérivée de $f(x)=x^3-2x^2+x$ est :",
      "$f'(x)=3x^2-4x+1$",
      [
        ["$f'(x)=3x^2-2x+1$", "derivation"],
        ["$f'(x)=x^2-4x+1$", "derivation"],
        ["$f'(x)=3x^2-4x$", "derivation"],
      ]
    ),
    mcq(
      "e2-D2",
      "derivation",
      "Dérive un quotient de deux fonctions",
      "La dérivée de $f(x)=\\dfrac{2x+1}{x-3}$ est :",
      "$f'(x)=\\dfrac{-7}{(x-3)^2}$",
      [
        ["$f'(x)=\\dfrac{7}{(x-3)^2}$", "derivee_regles"],
        ["$f'(x)=2$", "derivee_regles"],
        ["$f'(x)=\\dfrac{-7}{x-3}$", "derivee_regles"],
      ]
    ),

    // ----- Branches infinies -----
    mcq(
      "e2-B1",
      "branches",
      "Détermine une asymptote oblique",
      "La courbe de $f(x)=\\dfrac{x^2+1}{x-1}$ admet en $+\\infty$ l'asymptote oblique d'équation :",
      "$y=x+1$",
      [
        ["$y=x$", "branches_infinies"],
        ["$y=x-1$", "branches_infinies"],
        ["$y=1$", "branches_infinies"],
      ]
    ),
    mcq(
      "e2-B2",
      "branches",
      "Reconnaît une branche parabolique",
      "Pour $f(x)=x^2+1$, la courbe admet en $+\\infty$ :",
      "une branche parabolique de direction l'axe des ordonnées",
      [
        ["une asymptote horizontale", "branches_infinies"],
        ["une asymptote oblique", "branches_infinies"],
        ["une asymptote verticale", "branches_infinies"],
      ]
    ),

    // ----- Fonctions trigonométriques -----
    mcq(
      "e2-T1",
      "trigo",
      "Dérive une fonction trigonométrique composée",
      "La dérivée de $f(x)=\\sin(2x)$ est :",
      "$f'(x)=2\\cos(2x)$",
      [
        ["$f'(x)=\\cos(2x)$", "fonctions_trigo"],
        ["$f'(x)=-2\\cos(2x)$", "fonctions_trigo"],
        ["$f'(x)=2\\sin(2x)$", "fonctions_trigo"],
      ]
    ),
    mcq(
      "e2-T2",
      "trigo",
      "Détermine la période d'une fonction trigonométrique",
      "La fonction $f(x)=\\cos(3x)$ est périodique de période :",
      "$\\dfrac{2\\pi}{3}$",
      [
        ["$2\\pi$", "fonctions_trigo"],
        ["$6\\pi$", "fonctions_trigo"],
        ["$\\dfrac{\\pi}{3}$", "fonctions_trigo"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "e2-S1",
      "suites",
      "Calcule un terme d'une suite arithmétique",
      "Soit $(u_n)$ la suite arithmétique de premier terme $u_0=4$ et de raison $3$. Alors $u_5=$",
      "$19$",
      [
        ["$22$", "suites"],
        ["$15$", "suites"],
        ["$12$", "suites"],
      ]
    ),
    mcq(
      "e2-S2",
      "suites",
      "Calcule un terme d'une suite géométrique",
      "Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $2$. Alors $u_4=$",
      "$48$",
      [
        ["$96$", "suites"],
        ["$24$", "suites"],
        ["$11$", "suites"],
      ]
    ),

    // ----- Dénombrement -----
    mcq(
      "e2-N1",
      "denombrement",
      "Dénombre des permutations",
      "De combien de façons peut-on ranger $4$ livres distincts sur une étagère ?",
      "$24$",
      [
        ["$16$", "denombrement"],
        ["$4$", "denombrement"],
        ["$12$", "denombrement"],
      ]
    ),
    mcq(
      "e2-N2",
      "denombrement",
      "Dénombre des combinaisons",
      "De combien de façons peut-on choisir $2$ élèves parmi $6$ ?",
      "$15$",
      [
        ["$30$", "denombrement"],
        ["$12$", "denombrement"],
        ["$36$", "denombrement"],
      ]
    ),
  ],
};

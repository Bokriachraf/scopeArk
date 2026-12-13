import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences de l'informatique · 1er trimestre */
export const std3Info: TestDefinition = {
  id: "std-3sec-t1-info",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences de l'informatique · 1er trimestre",
  domains: [
    {
      id: "suites",
      label: "Suites réelles",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : termes généraux arithmétique et géométrique",
        goal: "Calculer 6 termes de suites arithmétiques et géométriques",
      },
    },
    {
      id: "analyse",
      label: "Fonctions, limites et continuité",
      short: "Analyse",
      remediation: {
        notion: "Limites et continuité : limites en l'infini et raccordement en un point",
        goal: "Calculer 5 limites et étudier la continuité de 3 fonctions",
      },
    },
    {
      id: "logique",
      label: "Logique et ensembles",
      short: "Logique",
      remediation: {
        notion: "Logique et ensembles : négation, quantificateurs, intersection et réunion",
        goal: "Nier 5 propositions avec quantificateurs et manipuler 5 ensembles",
      },
    },
    {
      id: "divisibilite",
      label: "Arithmétique : divisibilité",
      short: "Divisibilité",
      remediation: {
        notion: "Divisibilité : diviseurs, PGCD et PPCM",
        goal: "Déterminer diviseurs, PGCD et PPCM sur 6 exemples",
      },
    },
    {
      id: "congruences",
      label: "Arithmétique : congruences",
      short: "Congruences",
      remediation: {
        notion: "Congruences : restes et puissances modulo n",
        goal: "Calculer 6 restes et puissances modulo n",
      },
    },
  ],
  questions: [
    // ----- Suites réelles -----
    mcq(
      "i-S1",
      "suites",
      "Calcule un terme d'une suite arithmétique",
      "Soit $(u_n)$ la suite arithmétique de premier terme $u_0=3$ et de raison $4$. Alors $u_{10}=$",
      "$43$",
      [
        ["$47$", "suites"],
        ["$40$", "suites"],
        ["$44$", "suites"],
      ]
    ),
    mcq(
      "i-S2",
      "suites",
      "Calcule un terme d'une suite géométrique",
      "Soit $u_n=2\\times3^n$. Alors $u_3=$",
      "$54$",
      [
        ["$216$", "suites"],
        ["$18$", "suites"],
        ["$27$", "suites"],
      ]
    ),

    // ----- Fonctions, limites, continuité -----
    mcq(
      "i-A1",
      "analyse",
      "Calcule la limite d'une fonction rationnelle en l'infini",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{5x-2}{x+1}=$",
      "$5$",
      [
        ["$-2$", "limites"],
        ["$+\\infty$", "limites"],
        ["$0$", "limites"],
      ]
    ),
    mcq(
      "i-A2",
      "analyse",
      "Détermine un paramètre pour assurer la continuité",
      "Soit $f(x)=\\dfrac{x^2-9}{x-3}$ pour $x\\neq3$ et $f(3)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $3$ ?",
      "$a=6$",
      [
        ["$a=0$", "continuite"],
        ["$a=3$", "continuite"],
        ["$a=9$", "continuite"],
      ]
    ),

    // ----- Logique et ensembles -----
    mcq(
      "i-L1",
      "logique",
      "Nie une proposition avec quantificateur",
      "La négation de la proposition « $\\forall x\\in\\mathbb{R},\\ x^2\\ge0$ » est :",
      "$\\exists x\\in\\mathbb{R},\\ x^2<0$",
      [
        ["$\\forall x\\in\\mathbb{R},\\ x^2<0$", "logique_ensembles"],
        ["$\\exists x\\in\\mathbb{R},\\ x^2\\ge0$", "logique_ensembles"],
        ["$\\forall x\\in\\mathbb{R},\\ x^2\\le0$", "logique_ensembles"],
      ]
    ),
    mcq(
      "i-L2",
      "logique",
      "Détermine l'intersection de deux ensembles",
      "Soit $A=\\{1\\,;2\\,;3\\,;4\\}$ et $B=\\{3\\,;4\\,;5\\}$. Alors $A\\cap B=$",
      "$\\{3\\,;4\\}$",
      [
        ["$\\{1\\,;2\\,;3\\,;4\\,;5\\}$", "logique_ensembles"],
        ["$\\{1\\,;2\\}$", "logique_ensembles"],
        ["$\\{5\\}$", "logique_ensembles"],
      ]
    ),

    // ----- Divisibilité -----
    mcq(
      "i-D1",
      "divisibilite",
      "Dénombre les diviseurs d'un entier",
      "Combien le nombre $12$ admet-il de diviseurs positifs ?",
      "$6$",
      [
        ["$4$", "divisibilite"],
        ["$5$", "divisibilite"],
        ["$12$", "divisibilite"],
      ]
    ),
    mcq(
      "i-D2",
      "divisibilite",
      "Calcule un PGCD",
      "Le PGCD de $12$ et $18$ est :",
      "$6$",
      [
        ["$36$", "divisibilite"],
        ["$3$", "divisibilite"],
        ["$2$", "divisibilite"],
      ]
    ),

    // ----- Congruences -----
    mcq(
      "i-C1",
      "congruences",
      "Détermine un reste modulo n",
      "Si $17\\equiv r\\ [5]$ avec $0\\le r<5$, alors $r=$",
      "$2$",
      [
        ["$3$", "congruences"],
        ["$12$", "congruences"],
        ["$1$", "congruences"],
      ]
    ),
    mcq(
      "i-C2",
      "congruences",
      "Calcule une puissance modulo n",
      "Si $3^4\\equiv r\\ [5]$ avec $0\\le r<5$, alors $r=$",
      "$1$",
      [
        ["$4$", "congruences"],
        ["$3$", "congruences"],
        ["$0$", "congruences"],
      ]
    ),
  ],
};

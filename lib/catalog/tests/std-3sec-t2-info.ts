import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences de l'informatique · 2ème trimestre */
export const std3T2Info: TestDefinition = {
  id: "std-3sec-t2-info",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences de l'informatique · 2ème trimestre",
  domains: [
    {
      id: "derivation",
      label: "Fonction dérivée et étude de fonctions",
      short: "Dérivée",
      remediation: {
        notion: "Fonction dérivée et étude de fonctions : dérivée d'un polynôme, extremums",
        goal: "Dériver 6 polynômes et déterminer les extremums de 4 fonctions",
      },
    },
    {
      id: "suites",
      label: "Suites réelles (arithmétiques, géométriques, convergence)",
      short: "Suites",
      remediation: {
        notion: "Suites réelles : terme général et convergence d'une suite géométrique",
        goal: "Calculer 6 termes et déterminer la limite de 4 suites géométriques",
      },
    },
    {
      id: "denombrement",
      label: "Dénombrement",
      short: "Dénombr.",
      remediation: {
        notion: "Dénombrement : arrangements, combinaisons et parties d'un ensemble",
        goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
      },
    },
    {
      id: "divisibilite",
      label: "Arithmétique : divisibilité dans ℤ",
      short: "Divisibilité",
      remediation: {
        notion: "Divisibilité : critères de divisibilité et PGCD (algorithme d'Euclide)",
        goal: "Appliquer 5 critères de divisibilité et calculer 5 PGCD",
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
    // ----- Fonction dérivée et étude de fonctions -----
    mcq(
      "i2-D1",
      "derivation",
      "Dérive une fonction polynôme",
      "La dérivée de $f(x)=x^4-2x^2$ est :",
      "$f'(x)=4x^3-4x$",
      [
        ["$f'(x)=4x^3-2x$", "derivation"],
        ["$f'(x)=x^3-4x$", "derivation"],
        ["$f'(x)=4x^3-4$", "derivation"],
      ]
    ),
    mcq(
      "i2-D2",
      "derivation",
      "Détermine l'abscisse d'un extremum",
      "La fonction $f(x)=x^2-6x+5$ admet un minimum atteint en $x=$",
      "$3$",
      [
        ["$-3$", "etude_fonction"],
        ["$6$", "etude_fonction"],
        ["$-4$", "etude_fonction"],
      ]
    ),

    // ----- Suites réelles -----
    mcq(
      "i2-S1",
      "suites",
      "Calcule un terme d'une suite arithmétique",
      "Soit $(u_n)$ la suite arithmétique de premier terme $u_0=2$ et de raison $5$. Alors $u_{20}=$",
      "$102$",
      [
        ["$107$", "suites"],
        ["$100$", "suites"],
        ["$25$", "suites"],
      ]
    ),
    mcq(
      "i2-S2",
      "suites",
      "Étudie la convergence d'une suite géométrique",
      "La suite $u_n=\\left(\\dfrac12\\right)^n$ :",
      "converge vers $0$",
      [
        ["converge vers $\\dfrac12$", "limites_suites"],
        ["diverge vers $+\\infty$", "limites_suites"],
        ["converge vers $1$", "limites_suites"],
      ]
    ),

    // ----- Dénombrement -----
    mcq(
      "i2-N1",
      "denombrement",
      "Dénombre des arrangements",
      "Combien de mots de $3$ lettres distinctes peut-on former avec les lettres $A,B,C,D$ ?",
      "$24$",
      [
        ["$64$", "denombrement"],
        ["$12$", "denombrement"],
        ["$4$", "denombrement"],
      ]
    ),
    mcq(
      "i2-N2",
      "denombrement",
      "Dénombre des parties d'un ensemble",
      "Combien de sous-ensembles à $2$ éléments possède un ensemble de $5$ éléments ?",
      "$10$",
      [
        ["$20$", "denombrement"],
        ["$25$", "denombrement"],
        ["$32$", "denombrement"],
      ]
    ),

    // ----- Divisibilité dans Z -----
    mcq(
      "i2-V1",
      "divisibilite",
      "Applique un critère de divisibilité",
      "Lequel de ces nombres est divisible par $3$ ?",
      "$4\\,725$",
      [
        ["$4\\,721$", "divisibilite"],
        ["$4\\,723$", "divisibilite"],
        ["$4\\,726$", "divisibilite"],
      ]
    ),
    mcq(
      "i2-V2",
      "divisibilite",
      "Calcule un PGCD",
      "Le PGCD de $48$ et $18$ est :",
      "$6$",
      [
        ["$3$", "divisibilite"],
        ["$9$", "divisibilite"],
        ["$12$", "divisibilite"],
      ]
    ),

    // ----- Congruences -----
    mcq(
      "i2-C1",
      "congruences",
      "Détermine un reste modulo n",
      "Si $29\\equiv r\\ [6]$ avec $0\\le r<6$, alors $r=$",
      "$5$",
      [
        ["$4$", "congruences"],
        ["$3$", "congruences"],
        ["$1$", "congruences"],
      ]
    ),
    mcq(
      "i2-C2",
      "congruences",
      "Calcule une puissance modulo n",
      "Si $2^5\\equiv r\\ [7]$ avec $0\\le r<7$, alors $r=$",
      "$4$",
      [
        ["$3$", "congruences"],
        ["$5$", "congruences"],
        ["$1$", "congruences"],
      ]
    ),
  ],
};

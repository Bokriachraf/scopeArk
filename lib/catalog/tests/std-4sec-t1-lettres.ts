import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 4ème année secondaire · Lettres · 1er trimestre */
export const std4Lettres: TestDefinition = {
  id: "std-4sec-t1-lettres",
  countries: ["standard"],
  contexte: "4ème année secondaire · Lettres · 1er trimestre",
  domains: [
    {
      id: "second_degre",
      label: "Problèmes du second degré",
      short: "2nd degré",
      remediation: {
        notion: "Second degré : résoudre une équation et traduire un problème",
        goal: "Résoudre 6 équations et 3 problèmes du second degré",
      },
    },
    {
      id: "suites_arith",
      label: "Suites arithmétiques",
      short: "S. arithm.",
      remediation: {
        notion: "Suites arithmétiques : terme général et somme de termes",
        goal: "Calculer 6 termes et 4 sommes de suites arithmétiques",
      },
    },
    {
      id: "suites_geo",
      label: "Suites géométriques",
      short: "S. géom.",
      remediation: {
        notion: "Suites géométriques : terme général et limite",
        goal: "Calculer 6 termes et déterminer 4 limites de suites géométriques",
      },
    },
    {
      id: "derivation",
      label: "Nombre dérivé et dérivation",
      short: "Dérivation",
      remediation: {
        notion: "Dérivation : fonction dérivée et équation de la tangente",
        goal: "Dériver 8 fonctions et écrire 4 équations de tangentes",
      },
    },
    {
      id: "etude",
      label: "Étude de fonctions",
      short: "Étude",
      remediation: {
        notion: "Signe de la dérivée, sens de variation et extremum",
        goal: "Dresser le tableau de variations de 4 fonctions",
      },
    },
  ],
  questions: [
    // ----- Second degré -----
    mcq("l4-Q1", "second_degre", "Résout une équation du second degré", "Les solutions de $x^2-5x+6=0$ sont :", "$2$ et $3$", [
      ["$-2$ et $-3$", "erreur_signe"],
      ["$1$ et $6$", "second_degre"],
      ["$-1$ et $6$", "second_degre"],
    ]),
    mcq("l4-Q2", "second_degre", "Résout un problème avec une somme et un produit", "Deux nombres ont pour somme $10$ et pour produit $21$. Ces nombres sont :", "$3$ et $7$", [
      ["$4$ et $6$", "modelisation"],
      ["$2$ et $8$", "modelisation"],
      ["$1$ et $21$", "modelisation"],
    ]),

    // ----- Suites arithmétiques -----
    mcq("l4-A1", "suites_arith", "Calcule un terme d'une suite arithmétique", "Soit $(u_n)$ arithmétique avec $u_0=3$ et de raison $4$. Alors $u_{10}=$", "$43$", [
      ["$40$", "suites"],
      ["$47$", "suites"],
      ["$34$", "suites"],
    ]),
    mcq("l4-A2", "suites_arith", "Calcule une somme de termes consécutifs", "$2+5+8+11+14=$", "$40$", [
      ["$32$", "erreur_calcul"],
      ["$45$", "erreur_calcul"],
      ["$80$", "suites"],
    ]),

    // ----- Suites géométriques -----
    mcq("l4-G1", "suites_geo", "Calcule un terme d'une suite géométrique", "Soit $(v_n)$ géométrique avec $v_0=2$ et de raison $3$. Alors $v_4=$", "$162$", [
      ["$24$", "suites"],
      ["$1296$", "puissances"],
      ["$486$", "suites"],
    ]),
    mcq("l4-G2", "suites_geo", "Détermine la limite d'une suite géométrique", "La limite de $v_n=5\\times\\left(\\dfrac12\\right)^n$ est :", "$0$", [
      ["$5$", "limites_suites"],
      ["$+\\infty$", "limites_suites"],
      ["$\\dfrac12$", "limites_suites"],
    ]),

    // ----- Dérivation -----
    mcq("l4-D1", "derivation", "Dérive une fonction polynôme", "La dérivée de $f(x)=x^3-2x^2+5$ est :", "$f'(x)=3x^2-4x$", [
      ["$f'(x)=3x^2-4x+5$", "derivee_regles"],
      ["$f'(x)=x^2-2x$", "derivee_regles"],
      ["$f'(x)=3x^2-2x$", "derivee_regles"],
    ]),
    mcq("l4-D2", "derivation", "Détermine l'équation d'une tangente", "La tangente à la courbe de $f(x)=x^2$ au point d'abscisse $2$ a pour équation :", "$y=4x-4$", [
      ["$y=4x+4$", "tangente"],
      ["$y=4x$", "tangente"],
      ["$y=2x$", "tangente"],
    ]),

    // ----- Étude de fonctions -----
    mcq("l4-E1", "etude", "Détermine le minimum d'un trinôme", "Le minimum de $f(x)=x^2-4x+1$ sur $\\mathbb{R}$ est :", "$-3$", [
      ["$2$", "etude_fonction"],
      ["$1$", "etude_fonction"],
      ["$-2$", "etude_fonction"],
    ]),
    mcq("l4-E2", "etude", "Déduit le sens de variation du signe de la dérivée", "On a $f'(x)=\\dfrac{-3}{(x-1)^2}$ pour $x\\neq1$. Sur $]1\\,;+\\infty[$, la fonction $f$ est :", "décroissante", [
      ["croissante", "etude_fonction"],
      ["constante", "etude_fonction"],
      ["croissante puis décroissante", "etude_fonction"],
    ]),
  ],
};

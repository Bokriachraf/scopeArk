import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Mathématiques · 1er trimestre */
export const std3Math: TestDefinition = {
  id: "std-3sec-t1-math",
  countries: ["standard"],
  contexte: "3ème année secondaire · Mathématiques · 1er trimestre",
  domains: [
    {
      id: "fonctions",
      label: "Généralités sur les fonctions",
      short: "Fonctions",
      remediation: {
        notion: "Généralités sur les fonctions : domaine de définition et parité",
        goal: "Déterminer le domaine et la parité de 6 fonctions",
      },
    },
    {
      id: "continuite",
      label: "Continuité",
      short: "Continuité",
      remediation: {
        notion: "Continuité : limite à gauche, à droite et valeur en un point",
        goal: "Étudier la continuité de 4 fonctions définies par morceaux ou rationnelles",
      },
    },
    {
      id: "limites",
      label: "Limites et comportement asymptotique",
      short: "Limites",
      remediation: {
        notion: "Limites et asymptotes : formes indéterminées, limites en l'infini",
        goal: "Calculer 6 limites et en déduire les asymptotes",
      },
    },
    {
      id: "derivation",
      label: "Nombre dérivé",
      short: "Dérivée",
      remediation: {
        notion: "Nombre dérivé et tangente : calcul de f'(a) et équation de la tangente",
        goal: "Calculer 6 nombres dérivés et écrire 4 équations de tangentes",
      },
    },
    {
      id: "produit_scalaire",
      label: "Produit scalaire dans le plan",
      short: "Prod. scalaire",
      remediation: {
        notion: "Produit scalaire : expression analytique, norme, orthogonalité",
        goal: "Calculer 6 produits scalaires et reconnaître 4 couples orthogonaux",
      },
    },
    {
      id: "trigonometrie",
      label: "Angles orientés, trigonométrie et rotation",
      short: "Trigo",
      remediation: {
        notion: "Angles orientés, trigonométrie et rotation : mesure principale, rotation d'un point",
        goal: "Déterminer 5 mesures principales et l'image de 4 points par une rotation",
      },
    },
  ],
  questions: [
    // ----- Généralités sur les fonctions -----
    mcq(
      "m-F1",
      "fonctions",
      "Détermine le domaine de définition d'une fonction",
      "Quel est le domaine de définition de $f(x)=\\dfrac{x+1}{\\sqrt{x-3}}$ ?",
      "$]3\\,;+\\infty[$",
      [
        ["$[3\\,;+\\infty[$", "domaine_definition"],
        ["$\\mathbb{R}\\setminus\\{3\\}$", "domaine_definition"],
        ["$]-\\infty\\,;3[$", "domaine_definition"],
      ]
    ),
    mcq(
      "m-F2",
      "fonctions",
      "Étudie la parité d'une fonction",
      "La fonction $f(x)=x^3-3x$, définie sur $\\mathbb{R}$, est :",
      "impaire",
      [
        ["paire", "parite"],
        ["ni paire ni impaire", "parite"],
        ["constante", "parite"],
      ]
    ),

    // ----- Continuité -----
    mcq(
      "m-C1",
      "continuite",
      "Détermine un paramètre pour assurer la continuité",
      "Soit $f(x)=\\dfrac{x^2-1}{x-1}$ pour $x\\neq1$ et $f(1)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?",
      "$a=2$",
      [
        ["$a=0$", "continuite"],
        ["$a=1$", "continuite"],
        ["$a=-2$", "continuite"],
      ]
    ),
    mcq(
      "m-C2",
      "continuite",
      "Reconnaît l'ensemble de continuité d'une fonction rationnelle",
      "La fonction $f(x)=\\dfrac{2x+1}{x^2-4}$ est continue sur :",
      "$\\mathbb{R}\\setminus\\{-2\\,;2\\}$",
      [
        ["$\\mathbb{R}$", "continuite"],
        ["$\\mathbb{R}\\setminus\\{2\\}$", "continuite"],
        ["$\\mathbb{R}\\setminus\\{-\\tfrac12\\}$", "continuite"],
      ]
    ),

    // ----- Limites et asymptotes -----
    mcq(
      "m-L1",
      "limites",
      "Calcule la limite d'une fonction rationnelle en l'infini",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{3x^2-x+1}{x^2+2}=$",
      "$3$",
      [
        ["$0$", "limites"],
        ["$+\\infty$", "limites"],
        ["$\\tfrac12$", "limites"],
      ]
    ),
    mcq(
      "m-L2",
      "limites",
      "Détermine une asymptote horizontale",
      "Quelle est l'asymptote horizontale de la courbe de $f(x)=\\dfrac{2x+1}{x-3}$ ?",
      "$y=2$",
      [
        ["$y=3$", "asymptote"],
        ["$x=2$", "asymptote"],
        ["$y=\\tfrac12$", "asymptote"],
      ]
    ),

    // ----- Nombre dérivé -----
    mcq(
      "m-D1",
      "derivation",
      "Calcule un nombre dérivé",
      "Soit $f(x)=x^2+3x$. Le nombre dérivé $f'(2)$ vaut :",
      "$7$",
      [
        ["$10$", "derivation"],
        ["$4$", "derivation"],
        ["$3$", "derivation"],
      ]
    ),
    mcq(
      "m-D2",
      "derivation",
      "Écrit l'équation d'une tangente",
      "L'équation de la tangente à la courbe de $f(x)=x^2$ au point d'abscisse $1$ est :",
      "$y=2x-1$",
      [
        ["$y=2x$", "tangente"],
        ["$y=2x+1$", "tangente"],
        ["$y=x-1$", "tangente"],
      ]
    ),

    // ----- Produit scalaire -----
    mcq(
      "m-P1",
      "produit_scalaire",
      "Calcule un produit scalaire dans un repère orthonormé",
      "Pour $\\vec u(2\\,;3)$ et $\\vec v(-1\\,;4)$, le produit scalaire $\\vec u\\cdot\\vec v$ vaut :",
      "$10$",
      [
        ["$14$", "produit_scalaire"],
        ["$-10$", "produit_scalaire"],
        ["$(1\\,;7)$", "produit_scalaire"],
      ]
    ),
    mcq(
      "m-P2",
      "produit_scalaire",
      "Reconnaît des vecteurs orthogonaux",
      "Les vecteurs $\\vec u(3\\,;-2)$ et $\\vec v(4\\,;6)$ sont :",
      "orthogonaux",
      [
        ["colinéaires", "orthogonalite"],
        ["égaux", "orthogonalite"],
        ["opposés", "orthogonalite"],
      ]
    ),

    // ----- Angles orientés, trigonométrie, rotation -----
    mcq(
      "m-T1",
      "trigonometrie",
      "Détermine la mesure principale d'un angle orienté",
      "La mesure principale (dans $]-\\pi\\,;\\pi]$) d'un angle de mesure $\\dfrac{7\\pi}{3}$ est :",
      "$\\dfrac{\\pi}{3}$",
      [
        ["$\\dfrac{4\\pi}{3}$", "angles_orientes"],
        ["$-\\dfrac{\\pi}{3}$", "angles_orientes"],
        ["$\\dfrac{\\pi}{6}$", "angles_orientes"],
      ]
    ),
    mcq(
      "m-T2",
      "trigonometrie",
      "Détermine l'image d'un point par une rotation",
      "L'image du point $A(1\\,;0)$ par la rotation de centre $O$ et d'angle $\\dfrac{\\pi}{2}$ (sens direct) est :",
      "$(0\\,;1)$",
      [
        ["$(0\\,;-1)$", "rotation"],
        ["$(-1\\,;0)$", "rotation"],
        ["$(1\\,;1)$", "rotation"],
      ]
    ),
  ],
};

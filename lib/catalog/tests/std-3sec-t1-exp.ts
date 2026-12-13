import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences expérimentales · 1er trimestre */
export const std3Exp: TestDefinition = {
  id: "std-3sec-t1-exp",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences expérimentales · 1er trimestre",
  domains: [
    {
      id: "fonctions",
      label: "Généralités sur les fonctions",
      short: "Fonctions",
      remediation: {
        notion: "Généralités sur les fonctions : domaine de définition et résolution d'équations",
        goal: "Déterminer le domaine de 6 fonctions et résoudre 5 équations f(x) = 0",
      },
    },
    {
      id: "limites",
      label: "Continuité, limites et asymptotes",
      short: "Limites",
      remediation: {
        notion: "Limites et asymptotes : limites en l'infini, asymptote verticale et horizontale",
        goal: "Calculer 6 limites et déterminer les asymptotes de 4 fonctions",
      },
    },
    {
      id: "derivation",
      label: "Nombre dérivé",
      short: "Dérivée",
      remediation: {
        notion: "Nombre dérivé : formules de dérivation usuelles et calcul de f'(a)",
        goal: "Calculer 8 dérivées de fonctions polynômes",
      },
    },
    {
      id: "produit_scalaire",
      label: "Produit scalaire dans le plan",
      short: "Prod. scalaire",
      remediation: {
        notion: "Produit scalaire : expression analytique et norme d'un vecteur",
        goal: "Calculer 6 produits scalaires et 4 normes",
      },
    },
    {
      id: "trigonometrie",
      label: "Angles orientés et trigonométrie",
      short: "Trigo",
      remediation: {
        notion: "Trigonométrie : valeurs de cos et sin des angles remarquables",
        goal: "Retrouver cos et sin de 8 angles remarquables avec le cercle trigonométrique",
      },
    },
  ],
  questions: [
    // ----- Fonctions -----
    mcq(
      "e-F1",
      "fonctions",
      "Détermine le domaine de définition d'une fonction avec racine",
      "Quel est le domaine de définition de $f(x)=\\sqrt{2x-6}$ ?",
      "$[3\\,;+\\infty[$",
      [
        ["$]3\\,;+\\infty[$", "domaine_definition"],
        ["$]-\\infty\\,;3]$", "domaine_definition"],
        ["$\\mathbb{R}$", "domaine_definition"],
      ]
    ),
    mcq(
      "e-F2",
      "fonctions",
      "Résout l'équation f(x) = 0 pour une fonction du second degré",
      "Les solutions de l'équation $x^2-4x=0$ sont :",
      "$0$ et $4$",
      [
        ["uniquement $4$", "factorisation"],
        ["$-2$ et $2$", "factorisation"],
        ["uniquement $0$", "factorisation"],
      ]
    ),

    // ----- Continuité, limites, asymptotes -----
    mcq(
      "e-L1",
      "limites",
      "Calcule la limite d'une fonction rationnelle en l'infini",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{4x-1}{2x+3}=$",
      "$2$",
      [
        ["$4$", "limites"],
        ["$+\\infty$", "limites"],
        ["$-\\tfrac13$", "limites"],
      ]
    ),
    mcq(
      "e-L2",
      "limites",
      "Détermine une asymptote verticale",
      "La courbe de $f(x)=\\dfrac{1}{x-2}$ admet pour asymptote verticale la droite d'équation :",
      "$x=2$",
      [
        ["$y=2$", "asymptote"],
        ["$x=-2$", "asymptote"],
        ["$y=0$", "asymptote"],
      ]
    ),

    // ----- Nombre dérivé -----
    mcq(
      "e-D1",
      "derivation",
      "Calcule un nombre dérivé",
      "Soit $f(x)=x^3$. Le nombre dérivé $f'(1)$ vaut :",
      "$3$",
      [
        ["$1$", "derivation"],
        ["$3x^2$", "derivation"],
        ["$0$", "derivation"],
      ]
    ),
    mcq(
      "e-D2",
      "derivation",
      "Dérive une fonction polynôme",
      "La dérivée de $f(x)=3x^2-2x$ est :",
      "$f'(x)=6x-2$",
      [
        ["$f'(x)=6x^2-2$", "derivation"],
        ["$f'(x)=3x-2$", "derivation"],
        ["$f'(x)=6x$", "derivation"],
      ]
    ),

    // ----- Produit scalaire -----
    mcq(
      "e-P1",
      "produit_scalaire",
      "Calcule un produit scalaire dans un repère orthonormé",
      "Pour $\\vec u(1\\,;2)$ et $\\vec v(3\\,;-1)$, le produit scalaire $\\vec u\\cdot\\vec v$ vaut :",
      "$1$",
      [
        ["$5$", "produit_scalaire"],
        ["$-1$", "produit_scalaire"],
        ["$(3\\,;-2)$", "produit_scalaire"],
      ]
    ),
    mcq(
      "e-P2",
      "produit_scalaire",
      "Calcule le carré de la norme d'un vecteur",
      "Pour $\\vec u(3\\,;4)$, on a $\\|\\vec u\\|^2=$",
      "$25$",
      [
        ["$5$", "produit_scalaire"],
        ["$7$", "produit_scalaire"],
        ["$12$", "produit_scalaire"],
      ]
    ),

    // ----- Angles orientés et trigonométrie -----
    mcq(
      "e-T1",
      "trigonometrie",
      "Connaît les valeurs remarquables du cosinus",
      "$\\cos\\dfrac{\\pi}{3}=$",
      "$\\dfrac12$",
      [
        ["$\\dfrac{\\sqrt3}{2}$", "trigonometrie"],
        ["$1$", "trigonometrie"],
        ["$\\dfrac{\\sqrt2}{2}$", "trigonometrie"],
      ]
    ),
    mcq(
      "e-T2",
      "trigonometrie",
      "Détermine un cosinus dans le deuxième quadrant",
      "$\\cos\\dfrac{5\\pi}{6}=$",
      "$-\\dfrac{\\sqrt3}{2}$",
      [
        ["$\\dfrac{\\sqrt3}{2}$", "trigonometrie"],
        ["$-\\dfrac12$", "trigonometrie"],
        ["$\\dfrac12$", "trigonometrie"],
      ]
    ),
  ],
};

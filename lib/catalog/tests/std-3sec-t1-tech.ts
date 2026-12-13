import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Sciences techniques · 1er trimestre */
export const std3Tech: TestDefinition = {
  id: "std-3sec-t1-tech",
  countries: ["standard"],
  contexte: "3ème année secondaire · Sciences techniques · 1er trimestre",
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
      id: "limites",
      label: "Notion de limite",
      short: "Limites",
      remediation: {
        notion: "Notion de limite : limites en l'infini et formes indéterminées",
        goal: "Calculer 6 limites en identifiant d'abord la forme",
      },
    },
    {
      id: "continuite",
      label: "Continuité",
      short: "Continuité",
      remediation: {
        notion: "Continuité : raccordement en un point et fonctions continues usuelles",
        goal: "Déterminer un paramètre de raccordement sur 4 fonctions",
      },
    },
    {
      id: "derivation",
      label: "Dérivabilité",
      short: "Dérivabilité",
      remediation: {
        notion: "Dérivabilité : nombre dérivé et cas d'une fonction non dérivable",
        goal: "Calculer 6 nombres dérivés et étudier la dérivabilité de 3 fonctions",
      },
    },
    {
      id: "geometrie",
      label: "Produit scalaire et angles orientés",
      short: "Géométrie",
      remediation: {
        notion: "Produit scalaire et angles orientés : calcul analytique et relation de Chasles",
        goal: "Calculer 5 produits scalaires et appliquer Chasles dans 4 exercices",
      },
    },
  ],
  questions: [
    // ----- Fonctions -----
    mcq(
      "t-F1",
      "fonctions",
      "Détermine le domaine de définition d'une fonction rationnelle",
      "Quel est le domaine de définition de $f(x)=\\dfrac{1}{x^2-9}$ ?",
      "$\\mathbb{R}\\setminus\\{-3\\,;3\\}$",
      [
        ["$\\mathbb{R}\\setminus\\{3\\}$", "domaine_definition"],
        ["$\\mathbb{R}\\setminus\\{9\\}$", "domaine_definition"],
        ["$\\mathbb{R}$", "domaine_definition"],
      ]
    ),
    mcq(
      "t-F2",
      "fonctions",
      "Étudie la parité d'une fonction",
      "La fonction $f(x)=x^2+1$, définie sur $\\mathbb{R}$, est :",
      "paire",
      [
        ["impaire", "parite"],
        ["ni paire ni impaire", "parite"],
        ["à la fois paire et impaire", "parite"],
      ]
    ),

    // ----- Notion de limite -----
    mcq(
      "t-L1",
      "limites",
      "Calcule une limite en l'infini d'un polynôme",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\left(x^2-3x\\right)=$",
      "$+\\infty$",
      [
        ["$-\\infty$", "limites"],
        ["$0$", "limites"],
        ["$-3$", "limites"],
      ]
    ),
    mcq(
      "t-L2",
      "limites",
      "Lève une forme indéterminée en un point",
      "$\\displaystyle\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}=$",
      "$4$",
      [
        ["$0$", "limites"],
        ["$+\\infty$", "limites"],
        ["$2$", "limites"],
      ]
    ),

    // ----- Continuité -----
    mcq(
      "t-C1",
      "continuite",
      "Détermine un paramètre de raccordement",
      "Soit $f(x)=2x+1$ si $x\\le1$ et $f(x)=x^2+a$ si $x>1$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?",
      "$a=2$",
      [
        ["$a=3$", "continuite"],
        ["$a=0$", "continuite"],
        ["$a=1$", "continuite"],
      ]
    ),
    mcq(
      "t-C2",
      "continuite",
      "Reconnaît une fonction continue sur $\\mathbb{R}$",
      "Laquelle de ces fonctions est continue sur $\\mathbb{R}$ ?",
      "$x\\mapsto|x|$",
      [
        ["$x\\mapsto\\dfrac1x$", "continuite"],
        ["$x\\mapsto\\dfrac{x^2-1}{x-1}$", "continuite"],
        ["$x\\mapsto\\sqrt{x}$", "continuite"],
      ]
    ),

    // ----- Dérivabilité -----
    mcq(
      "t-D1",
      "derivation",
      "Calcule un nombre dérivé",
      "Soit $f(x)=x^2+3x$. Le nombre dérivé $f'(1)$ vaut :",
      "$5$",
      [
        ["$4$", "derivation"],
        ["$2$", "derivation"],
        ["$3$", "derivation"],
      ]
    ),
    mcq(
      "t-D2",
      "derivation",
      "Étudie la dérivabilité d'une fonction en un point",
      "La fonction $f(x)=|x|$ est-elle dérivable en $0$ ?",
      "Non : les demi-tangentes en $0$ sont différentes",
      [
        ["Oui, et $f'(0)=0$", "derivation"],
        ["Oui, et $f'(0)=1$", "derivation"],
        ["Oui, et $f'(0)=-1$", "derivation"],
      ]
    ),

    // ----- Produit scalaire et angles orientés -----
    mcq(
      "t-G1",
      "geometrie",
      "Calcule un produit scalaire dans un repère orthonormé",
      "Pour $\\vec u(2\\,;-1)$ et $\\vec v(1\\,;4)$, le produit scalaire $\\vec u\\cdot\\vec v$ vaut :",
      "$-2$",
      [
        ["$6$", "produit_scalaire"],
        ["$2$", "produit_scalaire"],
        ["$-6$", "produit_scalaire"],
      ]
    ),
    mcq(
      "t-G2",
      "geometrie",
      "Applique la relation de Chasles aux angles orientés",
      "Si $(\\vec u,\\vec v)=\\dfrac{\\pi}{4}$ et $(\\vec v,\\vec w)=\\dfrac{\\pi}{2}$, alors $(\\vec u,\\vec w)=$",
      "$\\dfrac{3\\pi}{4}$",
      [
        ["$\\dfrac{\\pi}{4}$", "angles_orientes"],
        ["$\\dfrac{3\\pi}{8}$", "angles_orientes"],
        ["$\\dfrac{\\pi}{8}$", "angles_orientes"],
      ]
    ),
  ],
};

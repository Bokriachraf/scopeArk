import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 4ème année secondaire · Sciences de l'informatique · 1er trimestre */
export const std4Info: TestDefinition = {
  id: "std-4sec-t1-info",
  countries: ["standard"],
  contexte: "4ème année secondaire · Sciences de l'informatique · 1er trimestre",
  domains: [
    {
      id: "suites",
      label: "Suites réelles : récurrence",
      short: "Suites",
      remediation: {
        notion: "Suites définies par récurrence et raisonnement par récurrence",
        goal: "Calculer 6 termes de suites récurrentes et rédiger 3 démonstrations par récurrence",
      },
    },
    {
      id: "convergence",
      label: "Suites réelles : convergence",
      short: "Convergence",
      remediation: {
        notion: "Convergence des suites : limite d'un quotient en n et suites sans limite",
        goal: "Déterminer la limite ou la divergence de 6 suites",
      },
    },
    {
      id: "limites",
      label: "Limites et continuité de fonctions",
      short: "Lim. / cont.",
      remediation: {
        notion: "Limites et continuité : limites en l'infini et définition de la continuité",
        goal: "Calculer 6 limites et justifier la continuité de 3 fonctions",
      },
    },
    {
      id: "derivabilite",
      label: "Dérivabilité (début)",
      short: "Dérivabilité",
      remediation: {
        notion: "Dérivabilité : nombre dérivé comme limite et dérivée d'une puissance",
        goal: "Calculer 4 nombres dérivés par la définition et dériver 6 fonctions",
      },
    },
    {
      id: "complexes",
      label: "Nombres complexes",
      short: "Complexes",
      remediation: {
        notion: "Nombres complexes : produit par le conjugué et module",
        goal: "Calculer 6 produits et 6 modules de nombres complexes",
      },
    },
  ],
  questions: [
    // ----- Suites : récurrence -----
    mcq(
      "i4-S1",
      "suites",
      "Calcule un terme d'une suite définie par récurrence",
      "Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+1$. Alors $u_3=$",
      "$15$",
      [
        ["$8$", "suites"],
        ["$7$", "suites"],
        ["$31$", "suites"],
      ]
    ),
    mcq(
      "i4-S2",
      "suites",
      "Connaît les étapes d'un raisonnement par récurrence",
      "Pour démontrer par récurrence qu'une propriété $P(n)$ est vraie pour tout entier $n\\ge0$, il faut :",
      "vérifier $P(0)$ et montrer que $P(n)\\Rightarrow P(n+1)$",
      [
        ["vérifier $P(0)$ et $P(1)$ seulement", "suites"],
        ["montrer seulement que $P(n)\\Rightarrow P(n+1)$", "suites"],
        ["vérifier $P(n)$ pour dix valeurs de $n$", "suites"],
      ]
    ),

    // ----- Suites : convergence -----
    mcq(
      "i4-V1",
      "convergence",
      "Calcule la limite d'un quotient en $n$",
      "$\\displaystyle\\lim_{n\\to+\\infty}\\dfrac{n+1}{2n+3}=$",
      "$\\dfrac12$",
      [
        ["$1$", "limites_suites"],
        ["$0$", "limites_suites"],
        ["$+\\infty$", "limites_suites"],
      ]
    ),
    mcq(
      "i4-V2",
      "convergence",
      "Reconnaît une suite sans limite",
      "La suite $u_n=(-1)^n$ :",
      "n'a pas de limite (elle diverge)",
      [
        ["converge vers $1$", "limites_suites"],
        ["converge vers $-1$", "limites_suites"],
        ["converge vers $0$", "limites_suites"],
      ]
    ),

    // ----- Limites et continuité -----
    mcq(
      "i4-L1",
      "limites",
      "Calcule la limite d'une fonction rationnelle en l'infini",
      "$\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{2x^2-1}{x^2+3x}=$",
      "$2$",
      [
        ["$0$", "limites"],
        ["$+\\infty$", "limites"],
        ["$-\\dfrac13$", "limites"],
      ]
    ),
    mcq(
      "i4-L2",
      "limites",
      "Connaît la définition de la continuité en un point",
      "Une fonction $f$ définie en $a$ est continue en $a$ si et seulement si :",
      "$\\displaystyle\\lim_{x\\to a}f(x)=f(a)$",
      [
        ["$\\displaystyle\\lim_{x\\to a}f(x)$ existe, sans condition sur $f(a)$", "continuite"],
        ["$f(a)=0$", "continuite"],
        ["$f$ est croissante au voisinage de $a$", "continuite"],
      ]
    ),

    // ----- Dérivabilité (début) -----
    mcq(
      "i4-D1",
      "derivabilite",
      "Calcule un nombre dérivé par la définition",
      "Pour $f(x)=x^2$, $\\displaystyle\\lim_{h\\to0}\\dfrac{f(3+h)-f(3)}{h}=$",
      "$6$",
      [
        ["$9$", "derivation"],
        ["$3$", "derivation"],
        ["$0$", "derivation"],
      ]
    ),
    mcq(
      "i4-D2",
      "derivabilite",
      "Dérive le carré d'une expression",
      "La dérivée de $f(x)=(x^2+1)^2$ est :",
      "$f'(x)=4x(x^2+1)$",
      [
        ["$f'(x)=2(x^2+1)$", "derivee_regles"],
        ["$f'(x)=4x$", "derivee_regles"],
        ["$f'(x)=2x(x^2+1)$", "derivee_regles"],
      ]
    ),

    // ----- Nombres complexes -----
    mcq(
      "i4-C1",
      "complexes",
      "Calcule le produit d'un nombre complexe par son conjugué",
      "$(2+i)(2-i)=$",
      "$5$",
      [
        ["$3$", "complexes"],
        ["$4$", "complexes"],
        ["$4-2i$", "complexes"],
      ]
    ),
    mcq(
      "i4-C2",
      "complexes",
      "Calcule le module d'un nombre complexe",
      "Le module de $z=-2+2i$ est :",
      "$2\\sqrt2$",
      [
        ["$4$", "complexes"],
        ["$2$", "complexes"],
        ["$\\sqrt2$", "complexes"],
      ]
    ),
  ],
};

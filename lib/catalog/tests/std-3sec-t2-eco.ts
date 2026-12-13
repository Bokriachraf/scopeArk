import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 3ème année secondaire · Économie et gestion · 2ème trimestre */
export const std3T2Eco: TestDefinition = {
  id: "std-3sec-t2-eco",
  countries: ["standard"],
  contexte: "3ème année secondaire · Économie et gestion · 2ème trimestre",
  domains: [
    {
      id: "derivation",
      label: "Dérivation et étude de fonctions (coût marginal, profit)",
      short: "Dérivation",
      remediation: {
        notion: "Fonctions économiques : coût marginal (dérivée du coût) et profit maximal",
        goal: "Calculer 4 coûts marginaux et déterminer le profit maximal de 3 situations",
      },
    },
    {
      id: "suites",
      label: "Suites réelles (intérêts simples et composés)",
      short: "Intérêts",
      remediation: {
        notion: "Intérêts simples (suite arithmétique) et composés (suite géométrique)",
        goal: "Résoudre 5 problèmes de placement en distinguant intérêts simples et composés",
      },
    },
    {
      id: "programmation",
      label: "Systèmes et programmation linéaire",
      short: "Prog. linéaire",
      remediation: {
        notion: "Systèmes linéaires et programmation linéaire : vérification et évaluation aux sommets",
        goal: "Résoudre 4 systèmes et 3 problèmes d'optimisation",
      },
    },
    {
      id: "denombrement",
      label: "Dénombrement",
      short: "Dénombr.",
      remediation: {
        notion: "Dénombrement : principe multiplicatif et combinaisons",
        goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
      },
    },
    {
      id: "probabilites",
      label: "Probabilités",
      short: "Probabilités",
      remediation: {
        notion: "Probabilités : équiprobabilité et événements incompatibles",
        goal: "Calculer 6 probabilités en précisant l'univers et les événements",
      },
    },
  ],
  questions: [
    // ----- Dérivation : coût marginal et profit -----
    mcq(
      "g2-D1",
      "derivation",
      "Calcule un coût marginal",
      "Le coût total de fabrication de $x$ articles est $C(x)=x^2+10x+50$. Le coût marginal $C'(5)$ vaut :",
      "$20$",
      [
        ["$125$", "fonction_economique"],
        ["$15$", "fonction_economique"],
        ["$10$", "fonction_economique"],
      ]
    ),
    mcq(
      "g2-D2",
      "derivation",
      "Détermine la quantité qui maximise un profit",
      "Le profit est $P(x)=-x^2+8x-7$. La quantité $x$ qui maximise le profit est :",
      "$4$",
      [
        ["$8$", "fonction_economique"],
        ["$7$", "fonction_economique"],
        ["$16$", "fonction_economique"],
      ]
    ),

    // ----- Suites : intérêts -----
    mcq(
      "g2-S1",
      "suites",
      "Calcule un capital à intérêts simples",
      "On place $1\\,000$ à intérêts simples de $5\\,\\%$ par an pendant $3$ ans. Le capital final est :",
      "$1\\,150$",
      [
        ["$1\\,157{,}63$", "suites"],
        ["$1\\,050$", "suites"],
        ["$1\\,500$", "suites"],
      ]
    ),
    mcq(
      "g2-S2",
      "suites",
      "Calcule un capital à intérêts composés",
      "On place $2\\,000$ à intérêts composés de $10\\,\\%$ par an pendant $2$ ans. Le capital final est :",
      "$2\\,420$",
      [
        ["$2\\,400$", "suites"],
        ["$2\\,200$", "suites"],
        ["$2\\,442$", "suites"],
      ]
    ),

    // ----- Systèmes et programmation linéaire -----
    mcq(
      "g2-P1",
      "programmation",
      "Résout un système de deux équations linéaires",
      "Résous le système $\\begin{cases}x+y=10\\\\2x+y=16\\end{cases}$.",
      "$x=6$ et $y=4$",
      [
        ["$x=4$ et $y=6$", "systemes_lineaires"],
        ["$x=5$ et $y=5$", "systemes_lineaires"],
        ["$x=3$ et $y=7$", "systemes_lineaires"],
      ]
    ),
    mcq(
      "g2-P2",
      "programmation",
      "Optimise une fonction économique sous contraintes",
      "On veut maximiser $Z=5x+4y$ sous les contraintes $x+y\\le6$, $x\\le4$, $x\\ge0$ et $y\\ge0$. La valeur maximale de $Z$ est :",
      "$28$",
      [
        ["$24$", "programmation_lineaire"],
        ["$20$", "programmation_lineaire"],
        ["$30$", "programmation_lineaire"],
      ]
    ),

    // ----- Dénombrement -----
    mcq(
      "g2-N1",
      "denombrement",
      "Applique le principe multiplicatif",
      "Un menu comprend une entrée ($3$ choix), un plat ($4$ choix) et un dessert ($2$ choix). Combien de menus différents peut-on composer ?",
      "$24$",
      [
        ["$9$", "denombrement"],
        ["$12$", "denombrement"],
        ["$6$", "denombrement"],
      ]
    ),
    mcq(
      "g2-N2",
      "denombrement",
      "Dénombre des combinaisons",
      "De combien de façons peut-on choisir $2$ articles parmi $5$ ?",
      "$10$",
      [
        ["$20$", "denombrement"],
        ["$25$", "denombrement"],
        ["$7$", "denombrement"],
      ]
    ),

    // ----- Probabilités -----
    mcq(
      "g2-R1",
      "probabilites",
      "Calcule une probabilité en situation d'équiprobabilité",
      "On lance un dé équilibré à $6$ faces. La probabilité d'obtenir un nombre pair est :",
      "$\\dfrac12$",
      [
        ["$\\dfrac13$", "probabilites"],
        ["$\\dfrac16$", "probabilites"],
        ["$\\dfrac23$", "probabilites"],
      ]
    ),
    mcq(
      "g2-R2",
      "probabilites",
      "Calcule la probabilité d'une réunion d'événements incompatibles",
      "Si $A$ et $B$ sont incompatibles avec $P(A)=0{,}3$ et $P(B)=0{,}4$, alors $P(A\\cup B)=$",
      "$0{,}7$",
      [
        ["$0{,}12$", "probabilites"],
        ["$0{,}1$", "probabilites"],
        ["$0{,}58$", "probabilites"],
      ]
    ),
  ],
};

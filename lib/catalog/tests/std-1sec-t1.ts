import type { TestDefinition } from "../../types";
import { mcq } from "./builder";

/** 1ère année secondaire · Tronc commun · 1er trimestre */
export const std1Sec: TestDefinition = {
  id: "std-1sec-t1",
  countries: ["standard"],
  contexte: "1ère année secondaire · 1er trimestre",
  domains: [
    {
      id: "arithmetique",
      label: "Arithmétique",
      short: "Arithmétique",
      remediation: {
        notion: "Arithmétique : divisibilité, PGCD, PPCM et fractions irréductibles",
        goal: "Calculer 6 PGCD ou PPCM et simplifier 6 fractions",
      },
    },
    {
      id: "decimaux",
      label: "Décimaux et notation scientifique",
      short: "Décimaux",
      remediation: {
        notion: "Nombres décimaux : notation scientifique et arrondi",
        goal: "Écrire 6 nombres en notation scientifique et en arrondir 6",
      },
    },
    {
      id: "litteral",
      label: "Calcul littéral et identités remarquables",
      short: "Littéral",
      remediation: {
        notion: "Développement, factorisation et identités remarquables",
        goal: "Développer 6 expressions et en factoriser 6 autres",
      },
    },
    {
      id: "equations",
      label: "Équations et inéquations du 1er degré",
      short: "Équations",
      remediation: {
        notion: "Équations et inéquations du 1er degré à une inconnue",
        goal: "Résoudre 5 équations et 5 inéquations avec vérification",
      },
    },
    {
      id: "angles",
      label: "Angles et cercle",
      short: "Angles",
      remediation: {
        notion: "Angle inscrit et angle au centre interceptant le même arc",
        goal: "Calculer des angles dans 6 configurations liées au cercle",
      },
    },
    {
      id: "thales",
      label: "Théorème de Thalès et réciproque",
      short: "Thalès",
      remediation: {
        notion: "Thalès : rapports égaux, calcul de longueurs et parallélisme",
        goal: "Calculer 4 longueurs et prouver 3 parallélismes",
      },
    },
  ],
  questions: [
    // ----- Arithmétique -----
    mcq("p1-A1", "arithmetique", "Calcule un PGCD", "Le PGCD de $48$ et $36$ est :", "$12$", [
      ["$6$", "divisibilite"],
      ["$144$", "divisibilite"],
      ["$4$", "divisibilite"],
    ]),
    mcq("p1-A2", "arithmetique", "Rend une fraction irréductible", "La forme irréductible de $\\dfrac{84}{126}$ est :", "$\\dfrac23$", [
      ["$\\dfrac{42}{63}$", "fractions"],
      ["$\\dfrac{14}{21}$", "fractions"],
      ["$\\dfrac34$", "fractions"],
    ]),

    // ----- Décimaux -----
    mcq("p1-D1", "decimaux", "Écrit un nombre en notation scientifique", "La notation scientifique de $0{,}00045$ est :", "$4{,}5\\times10^{-4}$", [
      ["$45\\times10^{-5}$", "puissances"],
      ["$4{,}5\\times10^{4}$", "puissances"],
      ["$4{,}5\\times10^{-3}$", "puissances"],
    ]),
    mcq("p1-D2", "decimaux", "Arrondit un nombre décimal", "L'arrondi au centième de $3{,}4567$ est :", "$3{,}46$", [
      ["$3{,}45$", "erreur_calcul"],
      ["$3{,}5$", "erreur_calcul"],
      ["$3{,}457$", "erreur_calcul"],
    ]),

    // ----- Calcul littéral -----
    mcq("p1-L1", "litteral", "Développe avec une identité remarquable", "$(2x-3)^2=$", "$4x^2-12x+9$", [
      ["$4x^2-9$", "factorisation"],
      ["$4x^2+9$", "factorisation"],
      ["$4x^2-6x+9$", "distributivite_incomplete"],
    ]),
    mcq("p1-L2", "litteral", "Factorise un carré parfait", "La forme factorisée de $x^2+10x+25$ est :", "$(x+5)^2$", [
      ["$(x-5)^2$", "erreur_signe"],
      ["$(x+5)(x-5)$", "factorisation"],
      ["$(x+25)^2$", "factorisation"],
    ]),

    // ----- Équations et inéquations -----
    mcq("p1-E1", "equations", "Résout une équation du 1er degré", "La solution de $4x+5=2x-3$ est :", "$x=-4$", [
      ["$x=4$", "erreur_signe"],
      ["$x=1$", "erreur_signe"],
      ["$x=-8$", "isoler_inconnue"],
    ]),
    mcq("p1-E2", "equations", "Résout une inéquation du 1er degré", "Les solutions de $3-2x\\le7$ sont les réels $x$ tels que :", "$x\\ge-2$", [
      ["$x\\le-2$", "inequation"],
      ["$x\\ge2$", "erreur_signe"],
      ["$x\\le2$", "inequation"],
    ]),

    // ----- Angles -----
    mcq("p1-G1", "angles", "Relie angle inscrit et angle au centre", "Un angle au centre mesure $80^\\circ$. Un angle inscrit interceptant le même arc mesure :", "$40^\\circ$", [
      ["$80^\\circ$", "angles_cercle"],
      ["$160^\\circ$", "angles_cercle"],
      ["$100^\\circ$", "angles_cercle"],
    ]),
    mcq("p1-G2", "angles", "Connaît l'angle inscrit dans un demi-cercle", "$[AB]$ est un diamètre d'un cercle et $M$ un point de ce cercle, distinct de $A$ et $B$. L'angle $\\widehat{AMB}$ mesure :", "$90^\\circ$", [
      ["$180^\\circ$", "angles_cercle"],
      ["$45^\\circ$", "angles_cercle"],
      ["$60^\\circ$", "angles_cercle"],
    ]),

    // ----- Thalès -----
    mcq("p1-T1", "thales", "Calcule une longueur avec le théorème de Thalès", "Dans un triangle $ABC$, $M\\in[AB]$, $N\\in[AC]$ et $(MN)\\parallel(BC)$. Si $AM=2$, $AB=6$ et $BC=9$, alors $MN=$", "$3$", [
      ["$5$", "thales"],
      ["$27$", "thales"],
      ["$4{,}5$", "thales"],
    ]),
    mcq("p1-T2", "thales", "Utilise la réciproque de Thalès", "Dans un triangle $ABC$, $M\\in[AB]$ et $N\\in[AC]$ avec $AM=2$, $AB=5$, $AN=4$ et $AC=10$. On peut conclure que :", "$(MN)$ est parallèle à $(BC)$", [
      ["$(MN)$ est perpendiculaire à $(BC)$", "thales"],
      ["$(MN)$ coupe $(BC)$", "thales"],
      ["$MN=BC$", "thales"],
    ]),
  ],
};

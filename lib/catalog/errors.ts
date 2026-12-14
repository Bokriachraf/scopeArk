/**
 * Catalogue des types d'erreurs repérables.
 * Chaque mauvaise réponse d'un QCM porte une de ces étiquettes ; le moteur d'analyse en
 * déduit les erreurs « observées » (≥ 2 occurrences) et la piste de remédiation.
 *
 * Pour ajouter une erreur : ajouter une entrée ici, elle devient utilisable immédiatement
 * dans les banques de questions (le type ErrorTag est dérivé des clés).
 */
export interface ErrorInfo {
  label: string;
  /** Notion à retravailler. */
  notion: string;
  /** Objectif mesurable pour le plan de remédiation. */
  goal: string;
}

export const ERRORS = {
  // ----- Calcul et algèbre (tronc commun) -----
  erreur_signe: {
    label: "Erreurs de signes (+ / −)",
    notion: "Règle des signes (addition, soustraction, multiplication de nombres relatifs)",
    goal: "Réussir 8 calculs sur 10 avec des nombres négatifs",
  },
  termes_semblables: {
    label: "Confusion entre termes semblables et non semblables",
    notion: "Termes semblables : reconnaître et regrouper ce qui peut l'être",
    goal: "Réduire 5 expressions en justifiant chaque regroupement",
  },
  distributivite_incomplete: {
    label: "Distributivité incomplète",
    notion: "Distributivité : multiplier chaque terme de la parenthèse",
    goal: "Développer 6 expressions en flèchant chaque multiplication",
  },
  operation_un_membre: {
    label: "Opération appliquée à un seul membre de l'équation",
    notion: "Équilibre d'une égalité : la même opération des deux côtés",
    goal: "Résoudre 5 équations en écrivant l'opération appliquée aux deux membres",
  },
  isoler_inconnue: {
    label: "Difficulté à isoler l'inconnue",
    notion: "Isoler l'inconnue : opérations inverses dans le bon ordre",
    goal: "Résoudre 5 équations à deux étapes avec vérification",
  },
  confusion_image_antecedent: {
    label: "Confusion entre f(x), image et antécédent",
    notion: "Vocabulaire des fonctions : image (sortie) et antécédent (entrée)",
    goal: "Distinguer et calculer image et antécédent sur 5 exemples",
  },
  substitution_calcul: {
    label: "Erreur de substitution ou de calcul d'image",
    notion: "Substitution : remplacer x par une valeur (parenthèses, puissances)",
    goal: "Calculer 6 images sans erreur en réécrivant l'expression avec parenthèses",
  },
  modelisation: {
    label: "Difficulté à traduire un énoncé en formule",
    notion: "Modélisation : traduire un énoncé en expression ou en équation",
    goal: "Identifier la quantité fixe et la quantité variable dans 4 situations",
  },
  priorite_operations: {
    label: "Priorité des opérations non respectée",
    notion: "Priorité des opérations (multiplication avant addition, parenthèses)",
    goal: "Réussir 5 calculs à plusieurs opérations en soulignant l'opération prioritaire",
  },
  fractions: {
    label: "Erreur dans les opérations sur les fractions",
    notion: "Opérations sur les fractions : dénominateur commun",
    goal: "Additionner et soustraire 5 fractions avec dénominateurs différents",
  },
  puissances: {
    label: "Confusion dans les exposants et les puissances",
    notion: "Exposants : puissances de nombres négatifs et exposants négatifs",
    goal: "Calculer 6 puissances en expliquant la règle utilisée",
  },
  pourcentages: {
    label: "Erreur dans les pourcentages",
    notion: "Pourcentages : variation, base de calcul et coefficient multiplicateur",
    goal: "Résoudre 4 problèmes de pourcentages avec la méthode du coefficient",
  },
  factorisation: {
    label: "Difficulté en factorisation / identités remarquables",
    notion: "Factorisation et identités remarquables : trinômes, carrés parfaits",
    goal: "Factoriser 5 trinômes et vérifier en redéveloppant",
  },
  inequation: {
    label: "Sens de l'inégalité non renversé (inéquations)",
    notion: "Inéquations : renverser le sens en multipliant ou divisant par un négatif",
    goal: "Résoudre 5 inéquations et tester une valeur de la solution",
  },
  verification: {
    label: "Solution non vérifiée (satisfait une seule condition)",
    notion: "Vérification d'une solution : tester dans toutes les conditions",
    goal: "Vérifier systématiquement 5 solutions par substitution",
  },
  lecture_graphique: {
    label: "Difficulté à interpréter points, pente ou graphique",
    notion: "Lecture de la droite : points, pente et ordonnée à l'origine",
    goal: "Retrouver l'équation d'une droite à partir de 2 points, 4 fois sur 5",
  },
  erreur_calcul: {
    label: "Erreur de calcul courante",
    notion: "Fluidité de calcul : méthode, étapes écrites et relecture",
    goal: "Réussir une série de 10 calculs mixtes avec relecture",
  },
  second_degre: {
    label: "Erreur sur le second degré",
    notion: "Second degré : discriminant, racines et signe du trinôme",
    goal: "Résoudre 5 équations et 4 inéquations du second degré",
  },
  statistiques: {
    label: "Erreur en statistiques",
    notion: "Statistiques : moyenne, médiane (série ordonnée) et variance",
    goal: "Calculer moyenne, médiane et variance de 4 séries",
  },

  // ----- Analyse -----
  domaine_definition: {
    label: "Erreur sur le domaine de définition",
    notion: "Domaine de définition : dénominateur non nul, radicande positif",
    goal: "Déterminer le domaine de 6 fonctions (rationnelles et avec racine)",
  },
  parite: {
    label: "Confusion sur la parité d'une fonction",
    notion: "Parité : étudier f(−x) pour reconnaître fonctions paires et impaires",
    goal: "Étudier la parité de 5 fonctions en calculant f(−x)",
  },
  continuite: {
    label: "Difficulté avec la continuité",
    notion: "Continuité : limite à gauche, limite à droite et valeur en un point",
    goal: "Déterminer un paramètre assurant la continuité, 4 fois sur 5",
  },
  limites: {
    label: "Erreur dans le calcul de limites",
    notion: "Limites : formes indéterminées et comparaison des degrés",
    goal: "Calculer 6 limites en identifiant d'abord la forme",
  },
  asymptote: {
    label: "Confusion entre asymptote verticale et horizontale",
    notion: "Asymptotes : verticales (x = a) et horizontales (y = b)",
    goal: "Déterminer les asymptotes de 4 fonctions rationnelles",
  },
  derivation: {
    label: "Erreur dans le calcul du nombre dérivé",
    notion: "Dérivation : formules de dérivation et nombre dérivé en un point",
    goal: "Calculer 8 dérivées puis les évaluer en un point sans confondre f(a) et f'(a)",
  },
  tangente: {
    label: "Erreur sur l'équation de la tangente",
    notion: "Tangente : y = f'(a)(x − a) + f(a)",
    goal: "Écrire l'équation de 4 tangentes en identifiant f(a) et f'(a)",
  },
  suites: {
    label: "Erreur sur les suites",
    notion: "Suites : terme général arithmétique et géométrique, indice de départ",
    goal: "Calculer 6 termes de suites arithmétiques et géométriques sans décalage d'indice",
  },

  // ----- Géométrie -----
  produit_scalaire: {
    label: "Erreur de calcul du produit scalaire",
    notion: "Produit scalaire : expression analytique et norme",
    goal: "Calculer 6 produits scalaires et normes sans les confondre avec une somme de vecteurs",
  },
  orthogonalite: {
    label: "Confusion entre orthogonalité et colinéarité",
    notion: "Orthogonalité (u·v = 0) et colinéarité (déterminant nul)",
    goal: "Reconnaître vecteurs orthogonaux et colinéaires sur 5 couples",
  },
  trigonometrie: {
    label: "Erreur de valeurs trigonométriques",
    notion: "Trigonométrie : valeurs remarquables et signe sur le cercle",
    goal: "Retrouver cos et sin des angles remarquables avec le cercle trigonométrique",
  },
  angles_orientes: {
    label: "Difficulté avec les angles orientés",
    notion: "Angles orientés : mesure principale et relation de Chasles",
    goal: "Déterminer la mesure principale de 5 angles et appliquer Chasles",
  },
  rotation: {
    label: "Confusion sur le sens d'une rotation",
    notion: "Rotation : centre, angle et sens direct",
    goal: "Construire l'image de 4 points par une rotation",
  },

  // ----- Discret, arithmétique, algèbre linéaire -----
  logique_ensembles: {
    label: "Difficulté en logique et ensembles",
    notion: "Logique et ensembles : négation, quantificateurs, intersection et réunion",
    goal: "Nier 5 propositions avec quantificateurs et manipuler 5 ensembles",
  },
  divisibilite: {
    label: "Erreur en divisibilité",
    notion: "Divisibilité : diviseurs, PGCD et PPCM",
    goal: "Déterminer diviseurs, PGCD et PPCM sur 6 exemples",
  },
  congruences: {
    label: "Erreur sur les congruences",
    notion: "Congruences : restes et puissances modulo n",
    goal: "Calculer 6 restes et puissances modulo n",
  },
  systemes_lineaires: {
    label: "Erreur sur les systèmes linéaires",
    notion: "Systèmes linéaires : résolution et vérification dans chaque équation",
    goal: "Résoudre 5 systèmes et vérifier la solution dans les deux équations",
  },
  inequations_lineaires: {
    label: "Erreur sur les inéquations à deux variables",
    notion: "Inéquations linéaires à deux variables : tester un point pour trouver le demi-plan",
    goal: "Représenter 4 demi-plans en testant un point",
  },
  programmation_lineaire: {
    label: "Difficulté en programmation linéaire",
    notion: "Programmation linéaire : polygone des contraintes et évaluation aux sommets",
    goal: "Résoudre 3 problèmes d'optimisation en évaluant la fonction à chaque sommet",
  },
  matrices: {
    label: "Erreur sur les matrices",
    notion: "Matrices : addition, produit par un réel et produit matriciel (non commutatif)",
    goal: "Effectuer 6 opérations sur des matrices 2×2",
  },
  // ----- 2ème trimestre : dérivées, étude de fonctions, complexes, dénombrement -----
  derivee_regles: {
    label: "Erreur sur les règles de dérivation (produit, quotient, composée)",
    notion: "Règles de dérivation : produit, quotient et fonction composée (dérivée de l'intérieur)",
    goal: "Dériver 8 fonctions (produits, quotients, puissances) en nommant la règle utilisée",
  },
  etude_fonction: {
    label: "Erreur dans l'étude des variations ou des extremums",
    notion: "Étude de fonctions : signe de la dérivée, tableau de variations, extremums",
    goal: "Dresser le tableau de variations de 4 fonctions et en déduire les extremums",
  },
  branches_infinies: {
    label: "Erreur sur les branches infinies",
    notion: "Branches infinies : asymptote oblique, branche parabolique (limite de f(x)/x)",
    goal: "Déterminer la nature de la branche infinie de 5 courbes",
  },
  fonctions_trigo: {
    label: "Erreur sur les fonctions trigonométriques",
    notion: "Fonctions trigonométriques : dérivées de sin et cos, période, dérivée de sin(ax)",
    goal: "Dériver et déterminer la période de 6 fonctions trigonométriques",
  },
  limites_suites: {
    label: "Erreur sur la limite d'une suite",
    notion: "Limites de suites : suites géométriques, quotients de polynômes en n, convergence",
    goal: "Déterminer la limite de 6 suites en justifiant la méthode",
  },
  complexes: {
    label: "Erreur sur les nombres complexes",
    notion: "Nombres complexes : forme algébrique, i² = −1, module et conjugué",
    goal: "Calculer 6 produits et modules de nombres complexes sans erreur de signe",
  },
  denombrement: {
    label: "Erreur de dénombrement (arrangement, permutation, combinaison)",
    notion: "Dénombrement : choisir entre arrangement, permutation et combinaison (ordre, répétition)",
    goal: "Résoudre 6 problèmes de dénombrement en justifiant le type de choix",
  },
  probabilites: {
    label: "Erreur de probabilité",
    notion: "Probabilités : équiprobabilité, événements incompatibles et indépendants",
    goal: "Calculer 6 probabilités en précisant la loi et les événements",
  },
  fonction_economique: {
    label: "Erreur sur les fonctions de coût et de profit",
    notion: "Fonctions économiques : coût marginal (dérivée du coût) et profit maximal",
    goal: "Calculer 4 coûts marginaux et déterminer le profit maximal de 3 situations",
  },
  // ----- 4ème année : réciproques, complexes avancés, isométries, primitives -----
  fonctions_reciproques: {
    label: "Erreur sur les fonctions réciproques",
    notion: "Fonctions réciproques : (f⁻¹)'(b) = 1 / f'(a) avec f(a) = b, symétrie par rapport à y = x",
    goal: "Calculer 5 dérivées de fonctions réciproques en identifiant d'abord a tel que f(a) = b",
  },
  complexes_trigo: {
    label: "Erreur sur la forme trigonométrique ou exponentielle",
    notion: "Complexes : module, argument (selon le quadrant) et forme exponentielle r·e^(iθ)",
    goal: "Écrire 6 nombres complexes sous forme trigonométrique en plaçant d'abord le point dans le plan",
  },
  equations_complexes: {
    label: "Erreur dans la résolution d'équations dans ℂ",
    notion: "Équations dans ℂ : discriminant négatif, racines conjuguées, équations à coefficients complexes",
    goal: "Résoudre 6 équations du second degré dans ℂ et vérifier chaque solution",
  },
  isometries: {
    label: "Confusion sur les isométries, déplacements et antidéplacements",
    notion: "Isométries du plan : conservation des distances, orientation, composition de symétries et rotations",
    goal: "Classer 8 transformations (déplacement ou antidéplacement) et déterminer 4 composées",
  },
  primitives: {
    label: "Erreur dans le calcul de primitives",
    notion: "Primitives : formules usuelles, constante d'intégration et condition initiale",
    goal: "Déterminer 8 primitives, dont 3 avec une condition initiale",
  },
  // ----- 2ème année secondaire -----
  valeur_absolue: {
    label: "Erreur sur la valeur absolue",
    notion: "Valeur absolue : distance entre deux réels et intervalles associés",
    goal: "Traduire 6 inégalités avec valeur absolue en intervalles",
  },
  vecteurs_barycentre: {
    label: "Erreur sur les vecteurs ou le barycentre",
    notion: "Vecteurs : colinéarité et barycentre pondéré",
    goal: "Tester la colinéarité sur 5 couples et calculer 4 barycentres",
  },
  transformations: {
    label: "Erreur sur les translations ou les homothéties",
    notion: "Translations et homothéties : images et effet sur les longueurs",
    goal: "Construire 6 images de points et de figures",
  },
  // ----- 1ère année secondaire -----
  angles_cercle: {
    label: "Erreur sur les angles dans le cercle",
    notion: "Angle inscrit, angle au centre et arc intercepté",
    goal: "Calculer des angles dans 6 configurations liées au cercle",
  },
  thales: {
    label: "Erreur sur le théorème de Thalès",
    notion: "Thalès et sa réciproque : rapports égaux et parallélisme",
    goal: "Calculer 4 longueurs et prouver 3 parallélismes",
  },
} as const satisfies Record<string, ErrorInfo>;

export type ErrorTag = keyof typeof ERRORS;

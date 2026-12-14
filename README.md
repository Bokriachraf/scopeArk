# ScopeArk · Diagnostic de mathématiques (12 à 17 ans)

Application Next.js **sans compte et sans base de données**. L'élève répond à un QCM adapté à
son âge ; le rapport d'observation (grille pédagogique en 7 sections) est généré automatiquement
à partir de ses réponses.

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Fonctionnement

1. **Accueil** : prénom (facultatif) + âge → tranche `12-13`, `14-15` ou `16-17`.
2. **Test** : 10 questions (2 par domaine) servies par `GET /api/questions?age=…`
   **sans les corrigés** (les bonnes réponses restent côté serveur).
3. **Analyse** : `POST /api/evaluate` calcule le rapport (`lib/analysis.ts`) et le renvoie.
   Rien n'est stocké.
4. **Rapport** : `/rapport` affiche la grille remplie, imprimable en PDF. Le bouton
   « Copier le lien » encode le rapport dans le fragment d'URL (`#r=…`), jamais envoyé au serveur.

## Comment l'observation est automatisée

| Section de la grille | Source |
|---|---|
| 1. Observations par exercice | bonne réponse = Acquis ; changée 2 fois ou plus = Fragile ; sinon Non acquis |
| 2. Stratégies et autonomie | indicateurs approchés : « Je ne sais pas », réponses très rapides et fausses, changements de réponse |
| 3. Types d'erreurs | chaque mauvaise réponse porte un `errorTag` ; « observée » à partir de 2 occurrences |
| 4. Synthèse par domaine | 2/2 Acquis, 1/2 Fragile, 0/2 Non acquis → priorité Basse / Moyenne / Haute |
| 5. Observations libres | champ de notes pour le tuteur (non enregistré) |
| 6. Plan de remédiation | règles dans `lib/meta.ts` (`ERROR_REMEDIATION`, `DOMAIN_REMEDIATION`) |
| 7. Retour au parent | brouillon généré, modifiable |

## Modifier ou ajouter des questions

Les banques sont dans `lib/questions/` (un fichier par tranche d'âge). Une question :

```ts
{
  id: "12-L2",
  domain: "calcul_litteral",
  competency: "Distributivité : multiplie chaque terme",
  statement: "Développe : $3(x + 4)$",
  options: [
    { id: "a", label: "$3x + 4$", errorTag: "distributivite_incomplete" },
    { id: "b", label: "$3x + 12$", correct: true },
    ...
  ],
}
```

- Formules avec KaTeX : `$...$`. Pour un dollar littéral, écrire `\\$` (ex. `20 \\$`).
- Chaque mauvaise réponse devrait porter un `errorTag` (voir `lib/types.ts`).
- Les options sont mélangées à l'affichage.
- Garder 2 questions par domaine pour que la notation 2/2 – 1/2 – 0/2 reste valide.

## Structure

```
app/
  page.tsx               accueil (âge)
  test/page.tsx          QCM
  rapport/page.tsx       rapport (session ou lien partagé)
  api/questions/route.ts questions sans corrigé
  api/evaluate/route.ts  correction + analyse
components/              MathText (KaTeX), RadarChart (SVG), ReportView
lib/
  questions/             banques par tranche d'âge
  analysis.ts            moteur d'observation automatique
  meta.ts                libellés, règles de remédiation, tranches d'âge
  share.ts               encodage du rapport dans l'URL
  types.ts
```

## Accès : uniquement avec un professeur

Le diagnostic ne se passe plus seul. L'accueil (`/`) propose deux entrées : « Je suis professeur » (vers `/salle`, l'**espace professeur**) et « Je suis élève ou parent » (vers `/diagnostic`, voir plus bas). Côté professeur :

1. Le professeur se connecte (email + mot de passe) ou **demande un compte**. Les comptes sont ceux
   de l'`auth-service` (SSO de Codalog) ; une demande crée un compte « en attente ».
2. Un **administrateur Codalog** valide la demande dans *Admin > Professeurs (ScopeArk)* : le compte
   reçoit le rôle `formateur`.
3. Le professeur validé crée une salle et envoie le lien élève (`/salle/CODE`).
4. Le professeur entre dans la salle (il est reconnu par son compte, plus par un paramètre d'adresse).
   Tant qu'il n'est pas présent, l'élève voit « En attente de ton prof » et ne peut pas démarrer le test.

**Comment la présence du prof est prouvée** : le serveur de ScopeArk vérifie le compte auprès d'`auth-service`
(`GET /api/auth/me`), puis remet au prof une preuve signée (HMAC, valable 3 minutes, renouvelée chaque
minute) publiée dans la présence de la salle. Les élèves la font vérifier par le serveur
(`POST /api/room/verify`). Variables : `NEXT_PUBLIC_AUTH_URL` et `SCOPEARK_ROOM_SECRET`
(voir `.env.example`).

## Demande de diagnostic (élève ou parent)

`/diagnostic` permet de demander un rendez-vous : prénom, pays, âge, numéro WhatsApp ou mobile
(celui d'un parent pour un mineur), date et créneau souhaités, consentement à être recontacté.
La date n'est qu'une préférence : un administrateur Codalog appelle, puis fixe le diagnostic.

ScopeArk **ne stocke rien** et ne se connecte pas à la base de Codalog. Le formulaire appelle
`POST /api/demande` (serveur ScopeArk) qui :

1. écarte les robots (champ piège, limite de 8 demandes par heure et par IP, Turnstile si configuré) ;
2. valide les champs ;
3. transmet la demande au backend de Codalog (`POST /api/demandes-diagnostic`), signée en HMAC-SHA256
   avec `SCOPEARK_LEAD_SECRET` (timestamp valable 5 minutes). Le backend refuse tout appel non signé.

Côté Codalog, la demande devient un document `DemandeDiagnostic` (statuts : Nouvelle, Contactée,
Planifiée, Réalisée, Sans réponse, Annulée), visible dans *Admin > Demandes de diagnostic* avec les
boutons WhatsApp et Appeler. À l'ouverture du formulaire, ScopeArk réveille le backend (Render en veille).

Variables : `CODALOG_API_URL`, `SCOPEARK_LEAD_SECRET` (identique des deux côtés), et facultativement
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` (voir `.env.example`).

## Catalogue de tests (pays, niveaux, sections)

L'élève choisit d'abord son **pays**, puis :

| Pays | Choix suivant | Test |
|---|---|---|
| Canada, France | l'âge (12 à 17 ans) | `age-12-13`, `age-14-15`, `age-16-17` |
| Standard (programme tunisien) | l'année (7ème, 8ème, 9ème de base ; 1ère à 4ème secondaire), puis la **section** pour les 3ème et 4ème | `std-3sec-t1-math`, `std-3sec-t1-exp`, … (convention `std-<niveau>-t<trimestre>-<section>`) |

Pour le programme Standard, l'élève choisit **l'année, puis le trimestre (1, 2 ou 3), puis la section**
(3ème et 4ème années). Disponibles aujourd'hui : les trois tests par âge, et pour la **3ème année secondaire** :

| Trimestre | Sections disponibles |
|---|---|
| 1er | Mathématiques, Sciences expérimentales, Sciences techniques, Sciences de l'informatique, Économie et gestion, Lettres |
| 2ème | Mathématiques (14 questions), Sciences expérimentales, Sciences techniques, Sciences de l'informatique, Économie et gestion (10 questions chacune). **Pas de Lettres** : absent du programme fourni |
| 3ème | « bientôt » |
Les autres niveaux sont listés avec la mention « bientôt ».

```
lib/catalog/
  countries.ts   pays, niveaux, sections, résolution vers un id de test (SANS réponses : utilisable côté navigateur)
  errors.ts      catalogue des types d'erreurs (libellé, notion, objectif de remédiation)
  registry.ts    registre SERVEUR de tous les tests (avec corrigés) + vérifications de cohérence
  tests/
    builder.ts          mcq() : construit une question (ordre des options sans lien avec la bonne réponse)
    age-bands.ts        tests Canada / France par tranche d'âge
    std-3sec-*.ts       un fichier par section de la 3ème année secondaire
```

Un test = des **domaines** (chacun avec libellé, libellé court pour le radar et piste de remédiation)
et des **questions** (2 par domaine : 2/2 Acquis, 1/2 Fragile, 0/2 Non acquis). Les domaines changent
selon la section : le rapport, le radar et le plan s'adaptent automatiquement.

### Ajouter un test (ex. 4ème secondaire, Math)

1. Créer `lib/catalog/tests/std-4sec-math.ts` sur le modèle de `std-3sec-math.ts` (id `std-4sec-math`).
2. L'ajouter au tableau `ALL` de `registry.ts`.
3. Ajouter son id à `AVAILABLE_TEST_IDS` dans `countries.ts` : la mention « bientôt » disparaît.
4. Si besoin d'une nouvelle erreur type, l'ajouter à `errors.ts`.

Au démarrage du serveur, le registre signale dans les journaux tout test déclaré mais absent, toute
question dans un domaine inconnu et toute question sans exactement une bonne réponse.

## Séance avec un prof (tableau partagé, gratuit)

Depuis l'accueil, « Séance avec un prof » crée une **salle** : un lien prof et un lien élève
(`/salle/CODE?r=prof` et `/salle/CODE`). Écran divisé : tableau à gauche, test (élève) ou suivi en
direct (prof) à droite. Prof et élève dessinent en même temps ; le rapport arrive chez le prof
dès la fin du test.

La synchronisation passe par **Supabase Realtime (Broadcast + Presence)**, plan gratuit.
Aucune table, aucune base de données : le tableau vit dans les navigateurs et disparaît quand
tout le monde quitte la salle.

Configuration :

1. Créer un projet gratuit sur https://supabase.com (aucune table à créer).
2. *Project Settings > API* : copier l'URL et la clé `anon` (ou `publishable`).
3. Copier `.env.example` en `.env.local` et remplir les deux valeurs, puis redémarrer `npm run dev`.
4. Sur Vercel : *Settings > Environment Variables*, mêmes noms, puis redéployer.
5. Si la connexion échoue, vérifier dans *Realtime Settings* que l'accès public aux canaux est activé.

Limites : le plan gratuit limite le nombre de connexions et de messages par seconde pour tout
le projet. Les traits sont donc envoyés par paquets toutes les 100 ms, ce qui reste très large
pour un tuteur. Le rôle (prof/élève) est déterminé par le lien : il n'y a pas d'authentification.

## Limites connues

- Un QCM permet de deviner : l'option « Je ne sais pas » et les distracteurs plausibles limitent
  ce biais, mais le rapport reste une aide à l'orientation, pas un diagnostic définitif.
- Les comportements comme « explique son raisonnement » nécessitent une observation en direct.
- Les questions sont une première proposition à valider avec le programme et les exercices
  de `feuille_diagnostic_mathematiques.pdf`.

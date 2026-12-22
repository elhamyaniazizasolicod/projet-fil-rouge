# Product Backlog : Service de Location de Voitures

## 1. Règles du Backlog

Le backlog s'appuie sur la [Vision Produit](../docs/produit/vision-produit.md), la [Note de cadrage](../docs/cadrage/note-cadrage.md) et les [Personas](../docs/analyse/personas.md). Il regroupe **22 User Stories** et **93 points** répartis sur **6 sprints**, priorisés en **MoSCoW** et articulés autour des 4 tables métier (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`).

État du Sprint 0 : livrés = cadrage, conception UX, maquette HTML interactive (`../docs/conception/maquettes/index.html`), rapport modulaire et présentations ; **aucun code dans `src/`** — US-01 à US-05 sont à implémenter en prérequis avant les sprints métier.

- **Format User Story :** « En tant que [Persona], je veux [Action] afin de [Bénéfice] ».
- **Critères INVEST :** Indépendante, Négociable, Valeur, Estimable, Petite, Testable.
- **Priorisation MoSCoW :** Must Have (67 pts, 16 US), Should Have (23 pts, 5 US), Could Have (3 pts, 1 US), Won't Have (hors MVP).

## 2. Grands Blocs (Epics)

- **Epic 1 — Parc automobile & Catalogue public :** catégories de véhicules, véhicules, statuts, recherche, filtres et fiches détaillées.
- **Epic 2 — Gestion des locataires :** fiches clients, unicité légale, validité du permis et historique des contrats.
- **Epic 3 — Contrats de location & Retours :** création sans chevauchement, calcul serveur du montant, clôture avec kilométrage, annulation et fiche imprimable.
- **Epic 4 — Fondations, Tableau de bord & API :** socle Laravel, bases MySQL, migrations des 4 tables, authentification/rôles, layout responsive, dashboard, API Sanctum et tests.

## 3. Répartition par Sprint

| Sprint | Objectif | User Stories | Points |
|---|---|---|---:|
| Sprint 0 | Fondations : projet, bases dev/test, migrations des 4 tables, auth/rôles, layout | US-01 à US-05 (5) | 18 |
| Sprint 1 | Catégories de véhicules & gestion du parc automobile | US-06 à US-09 (4) | 16 |
| Sprint 2 | Catalogue public & filtres de disponibilité | US-10 à US-12 (3) | 11 |
| Sprint 3 | Gestion des locataires & vérification des permis | US-13 à US-15 (3) | 11 |
| Sprint 4 | Contrats de location, anti-chevauchement & clôture des retours | US-16 à US-19 (4) | 19 |
| Sprint 5 | Tableau de bord, API Sanctum, tests et polish | US-20 à US-22 (3) | 18 |
| **Total** | **Planification du MVP** | **22** | **93** |

## 4. Liste des User Stories (MoSCoW)

### Must Have (Indispensable — 67 pts)

- **US-01 — Socle Laravel et route `/hello` (Epic 4, Sprint 0, 3 pts) :**
  - En tant que développeur, je veux un projet Laravel dans `src/` avec une route `/hello` répondant « Hello World » afin de prouver le socle technique.
- **US-02 — Deux bases MySQL dev et test (Epic 4, Sprint 0, 2 pts) :**
  - En tant que développeur, je veux `.env` sur `location_voitures` et `.env.testing` sur `location_voitures_test` afin de lancer les tests sans altérer les données de développement.
- **US-03 — Migrations des 4 tables métier et contraintes (Epic 4, Sprint 0, 5 pts) :**
  - En tant que développeur, je veux les migrations versionnées de `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location` afin de garantir un schéma reproductible (unicités et `onDelete('restrict')`).
- **US-04 — Authentification et rôles `admin` / `agent` (Epic 4, Sprint 0, 5 pts) :**
  - En tant qu'administrateur, je veux un système d'authentification avec les rôles `admin` et `agent` afin de sécuriser l'accès à l'espace de gestion (mots de passe hachés, Policies).
- **US-05 — Layout Blade responsive (Epic 4, Sprint 0, 3 pts) :**
  - En tant qu'utilisateur, je veux un layout Blade responsive (Tailwind, Preline, Alpine) afin de naviguer confortablement sur mobile comme sur bureau.
- **US-06 — Gérer les catégories de véhicules (Epic 1, Sprint 1, 3 pts) :**
  - En tant qu'administrateur, je veux créer, modifier, activer/désactiver et supprimer des catégories afin de structurer mon parc (suppression bloquée si des véhicules y sont rattachés).
- **US-07 — Gérer les véhicules (Epic 1, Sprint 1, 5 pts) :**
  - En tant qu'administrateur, je veux gérer les fiches des véhicules (CRUD complet) afin de tenir mon parc à jour (`immatriculation` unique, `prix_jour > 0`, `statut`, suppression bloquée si liés à des contrats).
- **US-08 — Rechercher et filtrer les véhicules en gestion (Epic 1, Sprint 1, 5 pts) :**
  - En tant qu'administrateur ou agent, je veux filtrer les véhicules par catégorie, statut, carburant, boîte et mot-clé afin de repérer immédiatement les véhicules disponibles ou en maintenance.
- **US-10 — Catalogue public des véhicules disponibles (Epic 1, Sprint 2, 5 pts) :**
  - En tant que visiteur, je veux consulter sans compte les catégories actives et les véhicules actifs disponibles afin de choisir une voiture.
- **US-11 — Filtres du catalogue public et état vide (Epic 1, Sprint 2, 3 pts) :**
  - En tant que visiteur, je veux filtrer par catégorie, carburant, boîte ou mot-clé et réinitialiser ma recherche lorsqu'il n'y a aucun résultat afin de trouver rapidement un modèle.
- **US-13 — Gérer les locataires (Epic 2, Sprint 3, 5 pts) :**
  - En tant qu'agent ou administrateur, je veux créer, modifier et activer/désactiver les fiches des locataires afin de centraliser leurs informations légales (unicité email, CIN/passeport, numéro de permis).
- **US-14 — Rechercher un locataire et vérifier son permis (Epic 2, Sprint 3, 3 pts) :**
  - En tant qu'agent, je veux rechercher un locataire et voir clairement si son permis est valide ou expiré afin d'éviter toute location non conforme.
- **US-16 — Créer un contrat avec calcul serveur du montant (Epic 3, Sprint 4, 5 pts) :**
  - En tant qu'agent, je veux créer un contrat liant un locataire et un véhicule sur une période donnée afin d'enregistrer la location (`prix_jour_applique` figé, `montant_total` calculé côté serveur, `date_fin_prevue >= date_debut`).
- **US-17 — Empêcher tout chevauchement et locataire non éligible (Epic 3, Sprint 4, 5 pts) :**
  - En tant qu'agent, je veux que le système refuse tout chevauchement de contrats actifs sur un même véhicule ainsi que tout locataire inactif ou au permis expiré afin de garantir la fiabilité du planning.
- **US-18 — Clôturer un contrat et libérer le véhicule (Epic 3, Sprint 4, 5 pts) :**
  - En tant qu'agent, je veux saisir la date de retour réelle et le kilométrage retour (`>= kilometrage_depart`) pour clôturer un contrat afin de remettre automatiquement le véhicule à `disponible` et mettre à jour son kilométrage.
- **US-22 — Campagne de tests automatisés et polish (Epic 4, Sprint 5, 5 pts) :**
  - En tant qu'équipe, je veux couvrir les règles critiques (unicités, suppressions bloquées, anti-chevauchement, permis expiré, calcul serveur, kilométrage retour) afin de maintenir `php artisan test` au vert.

### Should Have (Utile — 23 pts)

- **US-12 — Fiche détaillée véhicule et estimateur (Epic 1, Sprint 2, 3 pts) :**
  - En tant que visiteur, je veux consulter la fiche détaillée d'un véhicule et estimer un prix selon le nombre de jours afin de préparer mon budget avant de contacter l'agence.
- **US-15 — Historique des contrats d'un locataire (Epic 2, Sprint 3, 3 pts) :**
  - En tant qu'agent ou administrateur, je veux voir l'historique des contrats sur la fiche d'un locataire afin de suivre ses locations passées et en cours (suppression bloquée si contrats liés).
- **US-19 — Annuler un contrat, filtrer et imprimer (Epic 3, Sprint 4, 4 pts) :**
  - En tant qu'agent, je veux filtrer les contrats par statut, annuler un contrat `en_attente` et imprimer un récapitulatif de contrat afin de faciliter le suivi quotidien.
- **US-20 — Tableau de bord de suivi (Epic 4, Sprint 5, 5 pts) :**
  - En tant qu'administrateur, je veux consulter un tableau de bord (véhicules par statut, contrats en cours, retours attendus, total des montants des contrats) afin de piloter l'activité de l'agence.
- **US-21 — API Sanctum `/api/v1/*` (Epic 4, Sprint 5, 8 pts) :**
  - En tant que futur client mobile, je veux une API Sanctum exposant `categories`, `vehicules`, `locataires` et `contrats` afin de préparer l'application mobile (mêmes règles métier et autorisations).

### Could Have (Confort — 3 pts)

- **US-09 — Fiche véhicule détaillée en gestion (Epic 1, Sprint 1, 3 pts) :**
  - En tant qu'administrateur, je veux consulter l'historique des locations et l'évolution du kilométrage sur la fiche d'un véhicule afin de suivre son usage.

### Won't Have (Hors MVP)

- Paiement en ligne par carte bancaire et gestion comptable/fiscale avancée.
- Gestion des sinistres, amendes et assurances détaillées.
- Géolocalisation / suivi GPS temps réel et application mobile native (envisagés après l'API Sanctum).

## 5. Definition of Done (DoD)

Une User Story est considérée comme terminée lorsque :

- Les critères d'acceptation sont respectés côté serveur et côté interface.
- Les règles d'autorisation (Policies) et de validation (FormRequests) sont en place.
- Les tests PHPUnit / Pest couvrant les cas nominaux et les cas d'erreur passent au vert.
- Aucun fichier `.env` ou secret n'est versionné.
- Le code et la documentation sont mis à jour dans le dépôt.

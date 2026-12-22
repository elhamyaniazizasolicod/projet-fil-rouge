# Procès-verbal de revue — Sprint 0 Service de Location de Voitures

- Date : 21/12/2026
- Mode : préparation documentaire et maquette du Sprint 0 en autonomie assistée par IA.
- Participants : auteur du projet ([Nom et prénom à compléter]) et assistant IA exécutant.
- Limite honnête : aucun encadrant ni client/gérant d'agence externe n'a encore validé ce Sprint 0. Ce PV ne consigne que les livrables réellement créés et vérifiés le 21/12/2026, sans signature externe ni résultat de test applicatif inventé.

## 1. Objectif de la revue

Vérifier les livrables de la phase Sprint 0 pour le projet **Service de Location de Voitures** (4 tables métier : `categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`) :

1. Cadrage, vision produit, stack technique et Product Backlog Scrum.
2. Carte d'empathie, personas, user flow, UI kit et maquette HTML responsive.
3. Rapport modulaire (19 chapitres) compilé en `rapport/rapport.md` et supports de présentation Marp.
4. Présente revue et rétrospective du Sprint 0.

## 2. Modèle métier de référence

- `categorie_vehicule` — familles de véhicules et tarif de référence.
- `vehicule` — parc automobile rattaché à une catégorie, caractéristiques et statut.
- `locataire` — informations personnelles, pièce d'identité, permis de conduire et validité.
- `contrat_location` — contrats liant un locataire et un véhicule, période, kilométrage, tarif figé, montant calculé côté serveur et statut.

## 3. Livrables créés et vérifiés présents

- `README.md` et `.gitignore` à la racine de `sprint_0/`.
- `docs/cadrage/note-cadrage.md`
- `docs/cadrage/stack-technique.md`
- `docs/produit/vision-produit.md`
- `scrum/product-backlog.md` — 22 User Stories, 93 points, 6 sprints (18 + 16 + 11 + 11 + 19 + 18).
- `docs/analyse/empathie.md` et `docs/analyse/personas.md` (hypothèses à confirmer par entretiens réels).
- `docs/conception/user-flow.md`
- `docs/conception/ui-kit.md`
- `docs/conception/maquettes/index.html` (maquette HTML/Tailwind/Alpine.js avec illustrations SVG hors ligne).
- `presentation/presentation-sprint-0.md` et `presentation/presentation-finale.md` (+ logos `ofppt-logo.png`, `solicode-logo.png`).
- `rapport/` complet : documents thématiques, `assets/diagramme-de-classes.mmd`, 19 chapitres modulaires, script `concat-chapitres.js` et rapport consolidé `rapport/rapport.md`.
- `sprints/pv-review-0.md` et `sprints/retrospective-0.md`.

## 4. État technique réel et vérifications

- Les vérifications techniques (syntaxe JS de la maquette, compilation Node.js de `rapport/rapport.md` et présence des fichiers/liens) sont exécutées à l'issue de la génération des fichiers.
- **Non réalisé à ce stade :** aucun dossier Laravel `src/` n'est encore créé dans `sprint_0/`. Les bases MySQL (`location_voitures` et `location_voitures_test`), les migrations des 4 tables (US-03), l'authentification et les rôles (US-04) ainsi que le layout Blade (US-05) restent à implémenter.

## 5. Écarts et limites constatés

- Les personas et la carte d'empathie sont des hypothèses initiales non encore appuyées par des entretiens terrain datés.
- La maquette HTML affiche des données illustratives (catégories, véhicules, tarifs et contrats d'exemple).
- Les informations nominatives (nom de l'auteur, encadrant, URL du dépôt GitHub) sont signalées `[à compléter]` afin d'éviter toute attribution erronée.
- Aucun test PHPUnit/Pest n'est déclaré au vert car le code Laravel n'existe pas encore.

## 6. Décision de revue

- **Décision :** **GO documentaire et conception sur le périmètre préparé au Sprint 0.**
- **Réserve :** avant de démarrer le Sprint 1 (CRUD catégories et véhicules), il est nécessaire d'exécuter les stories techniques de fondation **US-01 à US-05** en TDD dans `sprint_0/src/` et de valider les besoins auprès d'utilisateurs réels.

## 7. Suites immédiates

1. Compléter les champs personnels (`auteur`, `encadrant`, `dépôt GitHub`) dans `README.md`, le rapport et les présentations.
2. Initialiser Laravel dans `sprint_0/src/` (US-01) et configurer les deux bases MySQL `location_voitures` et `location_voitures_test` (US-02).
3. Créer les migrations et contraintes des 4 tables métier (US-03) en TDD.
4. Mettre en place l'authentification et les rôles `admin` / `agent` (US-04), puis le layout Blade responsive (US-05).
5. Réaliser des entretiens terrain pour confirmer ou ajuster `docs/analyse/empathie.md` et `docs/analyse/personas.md`.

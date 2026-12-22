# Note de cadrage — Service de Location de Voitures

- Projet : **Service de Location de Voitures** — gestion du parc automobile, des catégories de véhicules, des locataires et des contrats de location, avec catalogue public de consultation.
- Auteur : [Nom et prénom à compléter].
- Modèle métier retenu : 4 tables (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`).
- Date de préparation Sprint 0 : 21/12/2026.
- Statut : cadrage du MVP, avant implémentation du socle Laravel (`src/`) et des sprints 1 à 5.

## 1. Problème

- De nombreuses petites et moyennes agences de location gèrent encore leurs véhicules, clients et contrats sur papier ou dans des tableurs séparés.
- Conséquences : risques de double réservation d'un même véhicule, erreurs de calcul sur la durée et le montant total, oubli de vérification d'expiration du permis de conduire et manque de visibilité instantanée sur les véhicules disponibles.

## 2. Réponse apportée par le produit

La plateforme centralise trois volets complémentaires dans un seul outil :

1. **Parc & catégories** — organiser les véhicules par catégorie avec tarifs journaliers et suivi du statut (`disponible`, `loue`, `en_maintenance`, `indisponible`).
2. **Locataires** — enregistrer chaque client avec ses coordonnées, sa pièce d'identité, son numéro de permis et sa date d'expiration.
3. **Contrats de location** — créer, suivre, clôturer et annuler des contrats avec contrôle anti-chevauchement et calcul automatique du montant côté serveur.

## 3. Acteurs

- **Visiteur (client potentiel, sans compte) :** consulte le catalogue des véhicules disponibles, recherche par mot-clé, filtre par catégorie, carburant et boîte de vitesse, estime un coût de location sur la fiche véhicule.
- **Agent de location (compte `agent`) :** gère les fiches des locataires, vérifie les permis, crée et clôture les contrats de location, consulte l'état du parc.
- **Administrateur (compte `admin`) :** dispose de tous les droits de l'agent, plus la gestion complète des catégories, des véhicules, des comptes utilisateurs et du tableau de bord de suivi.

## 4. Périmètre du MVP

### Inclus

- Catalogue public des véhicules actifs et disponibles, avec recherche et filtres (catégorie, carburant, boîte de vitesse).
- Fiches détaillées des véhicules : marque, modèle, année, carburant, boîte, nombre de places, tarif journalier, statut.
- CRUD des catégories de véhicules (`categorie_vehicule`).
- CRUD des véhicules (`vehicule`) avec gestion des statuts et unicité de l'immatriculation.
- CRUD des locataires (`locataire`) avec unicité de l'email, du CIN/passeport et du numéro de permis, et alerte sur permis expiré.
- CRUD et cycle de vie des contrats de location (`contrat_location`) : `en_attente`, `en_cours`, `termine`, `annule`.
- Contrôle anti-chevauchement des périodes de location par véhicule.
- Calcul automatique côté serveur du `montant_total` à partir du tarif figé (`prix_jour_applique`) et du nombre de jours.
- Clôture avec saisie de la date de retour réelle et du kilométrage retour (`>= kilometrage_depart`).
- Tableau de bord d'administration et API Sanctum pour un futur client mobile (Sprint 5).

### Exclus du MVP

- Paiement en ligne et passerelle bancaire.
- Facturation fiscale avancée et comptabilité.
- Gestion des sinistres, amendes et assurances détaillées.
- Suivi GPS / télématique des véhicules en temps réel.
- Application mobile native (NativePHP ou Kotlin envisagés après validation du MVP).

## 5. Modèle de données (4 tables métier)

Base `location_voitures`, 4 tables métier principales :

- `categorie_vehicule` : `id`, `nom`, `description`, `tarif_journalier_ref`, `actif`.
- `vehicule` : `id`, `categorie_vehicule_id`, `immatriculation`, `marque`, `modele`, `annee`, `carburant`, `boite_vitesse`, `nb_places`, `prix_jour`, `kilometrage`, `statut`, `actif`, `description`, `image`.
- `locataire` : `id`, `nom`, `prenom`, `email`, `telephone`, `cin_passeport`, `numero_permis`, `date_expiration_permis`, `adresse`, `actif`.
- `contrat_location` : `id`, `numero_contrat`, `locataire_id`, `vehicule_id`, `date_debut`, `date_fin_prevue`, `date_retour_reelle`, `kilometrage_depart`, `kilometrage_retour`, `prix_jour_applique`, `caution`, `montant_total`, `statut`, `notes`.

*(La table standard Laravel `users` porte l'authentification des comptes `admin` et `agent`.)*

Règles d'intégrité retenues :

- Unicités strictes : `categorie_vehicule.nom`, `vehicule.immatriculation`, `locataire.email`, `locataire.cin_passeport`, `locataire.numero_permis`, `contrat_location.numero_contrat`.
- Clés étrangères avec `onDelete('restrict')` : impossible de supprimer une catégorie liée à des véhicules, ni un véhicule ou un locataire lié à des contrats.
- `prix_jour > 0`, `nb_places >= 2`, `date_fin_prevue >= date_debut`, `kilometrage_retour >= kilometrage_depart`.
- Aucun chevauchement de contrats actifs (`en_attente`, `en_cours`) pour un même véhicule.
- Un locataire inactif ou ayant un permis expiré ne peut pas signer de nouveau contrat.
- `montant_total` calculé côté serveur à partir de `prix_jour_applique` et de la durée.

## 6. Contraintes

- Stack technique : Laravel (PHP 8.3+), MySQL 8.0+, Tailwind CSS + Preline UI, Alpine.js, authentification Laravel + Spatie Laravel-Permission + Policies + Sanctum, tests TDD (PHPUnit / Pest).
- Deux bases MySQL distinctes : `location_voitures` (dev) et `location_voitures_test` (tests), via `.env` et `.env.testing`.
- Contrôleurs minces, validation dans les FormRequests, autorisations dans les Policies, règles de chevauchement et calcul dans des Services dédiés, schéma uniquement par migrations versionnées.
- Méthode Scrum : incréments livrés et testés sprint par sprint.

## 7. Planning prévisionnel

- Sprint 0 — Fondations : projet, bases dev/test, migrations des 4 tables, authentification, rôles, layout — 18 points.
- Sprint 1 — Catégories de véhicules & parc automobile — 16 points.
- Sprint 2 — Catalogue public & filtres de disponibilité — 11 points.
- Sprint 3 — Gestion des locataires & validité des permis — 11 points.
- Sprint 4 — Contrats de location, anti-chevauchement & clôture des retours — 19 points.
- Sprint 5 — Tableau de bord, API Sanctum, tests & polish — 18 points.
- Total : **22 User Stories, 93 points, 6 sprints**.

## 8. Risques et limites

- Les besoins utilisateurs (empathie et personas) sont formulés comme **hypothèses initiales** à confirmer par des entretiens réels auprès de clients et d'un gérant/agent d'agence de location.
- Les exemples de véhicules et de tarifs présents dans la maquette HTML sont illustratifs et ne représentent pas une flotte réelle.
- Le socle Laravel (`src/`), les bases MySQL et la suite PHPUnit restent à initialiser avant de démarrer le Sprint 1.

## 9. Critère de sortie du Sprint 0

- Documents de cadrage, vision produit, backlog Scrum, analyse UX et conception présents.
- Maquette HTML responsive interactive dans `docs/conception/maquettes/index.html`.
- Rapport modulaire (19 chapitres) compilé en `rapport/rapport.md`.
- Supports de présentation Marp prêts dans `presentation/`.
- PV de revue et rétrospective du Sprint 0 consignés honnêtement dans `sprints/`.

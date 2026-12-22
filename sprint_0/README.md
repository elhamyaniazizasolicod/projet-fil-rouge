# Service de Location de Voitures — Sprint 0

**Gérer le parc automobile, suivre les locataires et piloter les contrats de location — en un seul endroit.**

Ce projet fil rouge propose une plateforme de **Service de Location de Voitures** permettant de présenter les véhicules disponibles par catégorie, d'enregistrer et suivre les locataires, et de gérer l'ensemble du cycle de vie des contrats de location (création, calcul du montant, suivi en cours, retour et clôture). Une API Sanctum prépare l'évolution vers une application mobile.

> **Expliquer le projet en 30 secondes :** « C'est une application qui permet à une agence de location de voitures de classer son parc par catégorie de véhicule, de suivre la disponibilité et les tarifs de chaque véhicule, d'enregistrer les fiches et permis des locataires, et de créer ou clôturer des contrats de location sans risque de double réservation. Le visiteur peut consulter le catalogue des véhicules disponibles avant de contacter l'agence. »

---

## 1. Le problème et la réponse

Gérer une agence de location de voitures avec des carnets papier, des tableurs dispersés ou des échanges téléphoniques expose à des erreurs fréquentes : double réservation d'un véhicule, tarif mal calculé, permis expiré non détecté ou difficulté à connaître l'état réel du parc. Le projet centralise trois besoins essentiels :

1. **Structurer le parc** — catégories de véhicules et fiches détaillées des véhicules (immatriculation, motorisation, boîte, tarif journalier, statut).
2. **Suivre les locataires** — coordonnées, pièces d'identité, permis de conduire, date d'expiration et historique des locations.
3. **Piloter les contrats** — création sans chevauchement de dates, calcul automatique du montant total côté serveur, suivi des retours et du kilométrage.

## 2. Fonctionnalités

### Espace public (sans compte)

- Consulter les catégories actives et les véhicules actifs disponibles.
- Rechercher par mot-clé (marque, modèle), filtrer par catégorie, carburant et boîte de vitesse.
- Consulter la fiche détaillée d'un véhicule : caractéristiques techniques, nombre de places, tarif journalier, statut de disponibilité.

### Espace gestion (agent / administrateur authentifié)

- Gérer les **catégories de véhicules** (CRUD complet, suppression bloquée si des véhicules y sont rattachés).
- Gérer les **véhicules** (CRUD complet, immatriculation unique, statut : `disponible`, `loue`, `en_maintenance`, `indisponible`).
- Gérer les **locataires** (CRUD complet, unicité email / CIN ou passeport / numéro de permis, vérification de validité du permis, activation / désactivation).
- Gérer les **contrats de location** (création sans chevauchement, calcul serveur du montant total, démarrage, clôture avec kilométrage retour et date de retour réelle, annulation, fiche imprimable).
- Consulter le tableau de bord de suivi : état du parc, contrats en cours, retours attendus et chiffres calculés à partir des contrats.

### Hors périmètre MVP

Le paiement en ligne par carte bancaire, la facturation fiscale complète, le suivi GPS en temps réel des véhicules, l'assurance en ligne et l'application mobile native ne font **pas** partie de la première version. Une API Sanctum (Sprint 5) prépare la future application mobile.

## 3. Stack technique

| Couche | Technologie | Rôle dans le projet |
|---|---|---|
| Backend | **Laravel** (PHP) | MVC, Eloquent, Blade, Form Requests, migrations |
| Base de données | **MySQL** | 4 tables métier relationnelles + tables d'authentification Laravel |
| Présentation | **Tailwind CSS + Preline UI** | Interfaces responsive, composants réutilisables |
| Réactivité | **Alpine.js** | Filtres instantanés, calcul d'estimation, modales, menu mobile |
| Sécurité | **Authentification Laravel + Spatie Laravel-Permission + Policies + Sanctum** | Rôles `admin` / `agent`, autorisations par ressource, API mobile |
| Tests | **TDD — PHPUnit / Pest** | Test d'abord (Red → Green → Refactor) à chaque règle métier |
| Environnement | **Windows / PowerShell**, Composer, npm, Git | Développement, tests et versionnement |
| Mobile (futur) | **NativePHP ou Kotlin** | Application mobile connectée via l'API Sanctum, hors MVP |

Le détail et la justification de chaque choix figurent dans le [dossier technique](docs/cadrage/stack-technique.md).

## 4. Architecture

Application web **monolithique rendue côté serveur** : Laravel génère les vues Blade, Alpine.js enrichit les interactions dans le navigateur, et une API Sanctum expose les mêmes ressources pour un futur client mobile.

```text
Navigateur (Blade + Tailwind/Preline + Alpine.js)
                    |
             Routes Laravel
                    |
        Controllers (minces) + FormRequests
                    |
        Policies (autorisations) + Services
                    |
             Modèles Eloquent
                    |
                  MySQL
```

Règles du projet : contrôleurs minces, validation dans les FormRequests, autorisations dans les Policies, logique de calcul et de disponibilité dans des Services dédiés, et tout changement de schéma via une migration versionnée.

## 5. Modèle de données

Base `location_voitures` — **4 tables métier principales** :

| Table | Rôle |
|---|---|
| `categorie_vehicule` | Familles de véhicules (Économique, Citadine, SUV, Berline, Utilitaire…) |
| `vehicule` | Fiches du parc automobile rattachées à une catégorie |
| `locataire` | Clients locataires, coordonnées et informations de permis |
| `contrat_location` | Contrats liant un locataire et un véhicule sur une période donnée |

*Note :* l'authentification des comptes d'administration (`admin`, `agent`) s'appuie sur la table standard `users` fournie par Laravel (et les tables de rôles/jetons si Spatie/Sanctum sont ajoutés).

Règles d'intégrité notables :

- `immatriculation` unique pour chaque véhicule ; `prix_jour > 0` ; `nb_places >= 2`.
- `email`, `cin_passeport` et `numero_permis` uniques pour chaque locataire.
- Suppression bloquée d'une `categorie_vehicule` contenant des véhicules, d'un `vehicule` ou d'un `locataire` référencé par un `contrat_location` (`onDelete('restrict')`).
- `date_fin_prevue >= date_debut` et absence de chevauchement entre contrats actifs (`en_attente` / `en_cours`) sur un même véhicule.
- Locataire `actif` et permis valide requis pour ouvrir un contrat.
- `montant_total` **calculé côté serveur** (nombre de jours × `prix_jour_applique`), jamais saisi librement.
- À la clôture (`termine`), `kilometrage_retour >= kilometrage_depart` et mise à jour du statut du véhicule à `disponible`.

## 6. Sécurité et rôles

- **Rôles :** `admin` (gestion complète des catégories, véhicules, locataires, contrats, utilisateurs et statistiques) ; `agent` (gestion opérationnelle des locataires et contrats, consultation du parc).
- **Policies :** protection de toutes les routes de gestion et contrôle des actions selon le rôle (ex : suppression de catégorie ou de véhicule réservée à l'admin).
- **Authentification :** session Laravel pour le web, jetons Sanctum pour l'API mobile future ; mots de passe hachés.
- **Validation :** toutes les règles métier (chevauchement, permis expiré, kilométrage, dates) sont vérifiées côté serveur.

## 7. État du projet (Sprint 0)

> **Statut :** cadrage, conception UX, maquette interactive, backlog et documentation du rapport Sprint 0 réalisés ; le socle Laravel (`src/`) reste à initialiser en prérequis du Sprint 1.

- ✅ Note de cadrage, vision produit et modèle de données des 4 tables définis.
- ✅ Carte d'empathie et personas structurés (hypothèses à valider par entretiens réels) dans [`docs/analyse/`](docs/analyse/).
- ✅ Stack technique arrêtée, parcours utilisateur, UI kit et maquette HTML interactive (`docs/conception/maquettes/index.html`).
- ✅ Product Backlog Scrum : **22 User Stories, 93 points, 6 sprints** — voir [`scrum/product-backlog.md`](scrum/product-backlog.md).
- ✅ Rapport modulaire (19 chapitres) compilé dans [`rapport/rapport.md`](rapport/rapport.md) et supports de présentation préparés dans [`presentation/`](presentation/).
- ⏳ Socle Laravel dans `src/`, bases MySQL dev/test, migrations des 4 tables, authentification/rôles et layout Blade : à implémenter (US-01 à US-05).

## 8. Installation prévue (développement local)

Prérequis : PHP 8.3+, Composer, Node.js + npm, MySQL 8.0+, Git.

```powershell
composer create-project laravel/laravel src
cd src
composer require spatie/laravel-permission
php artisan install:api
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install
npm install preline alpinejs
```

Puis configurer `.env` (`DB_DATABASE=location_voitures`) et `.env.testing` (`DB_DATABASE=location_voitures_test`), et lancer :

```powershell
php artisan migrate --seed
php artisan test
npm run dev
php artisan serve
```

## 9. Tests prévus (TDD)

Chaque fonctionnalité suivra le cycle TDD : **Red** (test qui échoue) → **Green** (implémentation minimale) → **Refactor**. Scénarios prioritaires :

- Unicité de l'immatriculation, de l'email, du CIN/passeport et du permis.
- Blocage de suppression d'une catégorie avec véhicules, d'un véhicule ou d'un locataire avec contrats.
- Refus d'un contrat en cas de chevauchement de dates sur un même véhicule.
- Refus d'un contrat si le locataire est inactif ou si son permis est expiré.
- Calcul exact côté serveur du `montant_total` (indépendamment des données envoyées par le client).
- Validation du kilométrage retour (`>= kilometrage_depart`) et remise du véhicule à `disponible` lors de la clôture.

## 10. Méthode de travail — Scrum

Le projet est découpé en **6 sprints incrémentaux** :

| Sprint | Objectif | Points |
|---|---|---:|
| Sprint 0 | Fondations : projet, bases dev/test, migrations des 4 tables, auth/rôles, layout | 18 |
| Sprint 1 | Catégories de véhicules & gestion du parc automobile | 16 |
| Sprint 2 | Catalogue public & filtres de disponibilité | 11 |
| Sprint 3 | Gestion des locataires et vérification des permis | 11 |
| Sprint 4 | Contrats de location, anti-chevauchement & clôture des retours | 19 |
| Sprint 5 | Tableau de bord, API Sanctum, tests et polish | 18 |

Détail des 22 User Stories et priorisation MoSCoW : [`scrum/product-backlog.md`](scrum/product-backlog.md).

## 11. Questions fréquentes

**Pourquoi limiter le modèle métier à 4 tables ?**
Les 4 tables (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`) couvrent tout le cœur métier d'une agence de location sans sur-ingénierie pour le MVP. Des évolutions (paiements, entretiens détaillés, factures, agences multiples) pourront s'y greffer après validation du MVP.

**Pourquoi figer `prix_jour_applique` et calculer `montant_total` côté serveur ?**
Si le tarif d'un véhicule change plus tard, les anciens contrats doivent conserver le prix convenu à la signature. Le calcul serveur garantit l'intégrité financière et empêche toute modification manuelle frauduleuse.

**Comment éviter la double réservation d'un véhicule ?**
Avant toute création ou modification de contrat actif (`en_attente`, `en_cours`), un service vérifie qu'aucun autre contrat actif n'existe pour le même `vehicule_id` sur une période qui chevauche `[date_debut, date_fin_prevue]`.

**Y aura-t-il une application mobile ?**
C'est prévu comme évolution post-MVP grâce à l'API Sanctum (Sprint 5) qui exposera les ressources `categories`, `vehicules`, `locataires` et `contrats`.

## 12. Documentation du projet

| Document | Contenu |
|---|---|
| [`docs/cadrage/note-cadrage.md`](docs/cadrage/note-cadrage.md) | Problème, périmètre MVP, acteurs, modèle des 4 tables, contraintes |
| [`docs/cadrage/stack-technique.md`](docs/cadrage/stack-technique.md) | Stack, architecture, bases dev/test, installation du socle |
| [`docs/produit/vision-produit.md`](docs/produit/vision-produit.md) | Vision, proposition de valeur, hors périmètre |
| [`scrum/product-backlog.md`](scrum/product-backlog.md) | 22 User Stories, 93 points, 6 sprints, priorisation MoSCoW |
| [`docs/analyse/empathie.md`](docs/analyse/empathie.md) | Carte d'empathie (hypothèses à confirmer par entretiens réels) |
| [`docs/analyse/personas.md`](docs/analyse/personas.md) | Personas Visiteur, Agent de location et Administrateur |
| [`docs/conception/user-flow.md`](docs/conception/user-flow.md) | Parcours catalogue, gestion du parc, locataires et contrats |
| [`docs/conception/ui-kit.md`](docs/conception/ui-kit.md) | Tokens visuels, composants, interactions Alpine, responsive |
| [`docs/conception/maquettes/index.html`](docs/conception/maquettes/index.html) | Maquette interactive Sprint 0 (catalogue, filtres, estimateur) |
| [`presentation/presentation-sprint-0.md`](presentation/presentation-sprint-0.md) | Support Marp — Bilan du Sprint 0 |
| [`presentation/presentation-finale.md`](presentation/presentation-finale.md) | Support Marp — Présentation générale du projet |
| [`sprints/pv-review-0.md`](sprints/pv-review-0.md) | PV de revue du Sprint 0 |
| [`sprints/retrospective-0.md`](sprints/retrospective-0.md) | Rétrospective du Sprint 0 et actions d'amélioration |
| [`rapport/rapport.md`](rapport/rapport.md) | Rapport modulaire consolidé (19 chapitres) |

## 13. Évolutions possibles

Paiement en ligne, gestion multi-agences, suivi des maintenances et assurances, upload de photos et documents numérisés (permis/CIN), facturation PDF automatisée, géolocalisation et application mobile (NativePHP ou Kotlin) — étudiées après validation du MVP.

---

**Auteur :** [Nom et prénom à compléter]
**Encadrant :** [Nom de l'encadrant à compléter]
**Filière :** Développement Mobile — Solicode Tanger
**Dépôt :** [URL du dépôt GitHub à compléter]

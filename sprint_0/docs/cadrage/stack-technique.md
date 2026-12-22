# Stack technique — Service de Location de Voitures

Ce document décrit la stack cible retenue pour le projet **Service de Location de Voitures** ainsi que les règles d'architecture et d'installation du socle technique.

## 1. Stack retenue

- **Backend :** Laravel (PHP 8.3+) — MVC, Eloquent ORM, Blade, Form Requests, Services, migrations versionnées.
- **Base de données :** MySQL 8.0+ — 4 tables métier relationnelles (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`) avec contraintes d'unicité et clés étrangères (`restrict`).
- **Présentation :** Tailwind CSS + Preline UI — interfaces responsive, formulaires et tableaux clairs.
- **Réactivité :** Alpine.js — filtres instantanés du catalogue, estimation rapide du prix de location, modales, menu mobile sans SPA lourde.
- **Sécurité :** authentification Laravel + Spatie Laravel-Permission + Policies + Sanctum — rôles `admin` / `agent`, autorisations par ressource et jetons API pour un futur client mobile.
- **Tests :** TDD avec PHPUnit / Pest — cycle Red → Green → Refactor sur les règles métier critiques.
- **Environnement :** Windows / PowerShell, Composer, Node.js + npm, Git.
- **Mobile (futur, hors MVP) :** NativePHP ou Kotlin via l'API Sanctum (Sprint 5).

## 2. Architecture

Application web monolithique rendue côté serveur : Laravel génère les vues Blade, Alpine.js enrichit les interactions dans le navigateur, et l'API Sanctum expose les mêmes ressources pour une future application mobile.

```text
Navigateur (Blade + Tailwind/Preline + Alpine.js)
                    |
             Routes Laravel
                    |
   Controllers (minces) + FormRequests
                    |
   Policies (autorisations) + Services (disponibilité, calcul tarif)
                    |
             Modèles Eloquent
                    |
                  MySQL
```

Règles d'architecture :

- Les contrôleurs restent minces.
- La validation des entrées vit dans les FormRequests.
- Les autorisations (`admin` vs `agent`) vivent dans les Policies.
- La logique métier (vérification de chevauchement de contrats, calcul de `montant_total`, vérification de validité du permis) vit dans des Services dédiés et testés.
- Tout changement de schéma passe par une migration versionnée.
- Mots de passe hachés, jamais en clair ; aucune donnée sensible (`.env`) commitée.

## 3. Bases de données prévues (Sprint 0)

- Développement : `.env` pointe sur la base MySQL `location_voitures`.
- Tests : `.env.testing` pointe sur la base MySQL `location_voitures_test`.
- `phpunit.xml` est aligné sur la connexion MySQL de test pour isoler intégralement les tests automatisés des données de développement.

## 4. Environnement vérifié le 21/12/2026

- Node.js `v26.15.1` (utilisé pour la compilation du rapport modulaire `rapport/concat-chapitres.js` et la vérification syntaxique).
- Les versions de PHP, Composer, MySQL et Git du poste devront être vérifiées au moment de l'initialisation du dossier `src/`.

## 5. Installation du socle (à exécuter pour US-01 et US-02)

Depuis le dossier `sprint_0/` :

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

Étapes de validation initiale :

- créer les bases MySQL `location_voitures` et `location_voitures_test` ;
- renseigner `.env` et `.env.testing` ;
- générer la clé d'application : `php artisan key:generate` ;
- implémenter la route `/hello`, son contrôleur, sa vue Blade et `tests/Feature/HelloWorldTest.php` ;
- exécuter `php artisan test`.

## 6. Commandes de référence

```powershell
cd src
php artisan migrate --seed
php artisan test
php artisan test --filter Contrat
php artisan serve
```

# Branche technique — Service de Location de Voitures

Cette section précise la stack cible retenue pour le MVP ainsi que l'état actuel du dépôt au Sprint 0.

## Stack cible

| Couche | Technologie | Rôle |
|---|---|---|
| Backend | PHP 8.3+, Laravel | Routage, logique métier, validation, migrations |
| Présentation | Blade, Tailwind CSS, Preline UI | Interfaces web responsive et composants |
| Interactions | Alpine.js | Filtres, estimateur de coût, modales |
| Données | MySQL 8.0+ | 4 tables métier relationnelles + authentification Laravel |
| Accès | Rôles (`admin`, `agent`), Policies, Spatie Laravel-Permission | Contrôle d'accès |
| API | Laravel Sanctum | Exposition `/api/v1/*` pour futur client mobile |
| Tests | PHPUnit / Pest, TDD | Vérification des règles métier critiques |
| Build frontend | Vite | Compilation des ressources |

NativePHP ou Kotlin sont envisagés comme évolutions mobiles post-MVP, appuyées sur l'API Sanctum.

## État au Sprint 0

- Documents de cadrage, backlog, conception et maquette HTML interactive prêts.
- Dossier Laravel `src/` non encore initialisé : PHP, Composer, MySQL, Spatie, Sanctum, Alpine.js et Preline UI seront installés lors de l'exécution d'US-01 à US-05.
- Node.js `v26.15.1` vérifié sur le poste pour la compilation du rapport (`concat-chapitres.js`).

## Principes d'architecture

Contrôleurs minces, validation dans les Form Requests, autorisations dans les Policies, logique métier (anti-chevauchement, calcul serveur du montant total, validité du permis) dans des Services testables et évolution du schéma exclusivement par migrations versionnées.

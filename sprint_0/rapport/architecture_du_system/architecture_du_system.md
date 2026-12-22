# Architecture du système — Service de Location de Voitures

## Architecture cible

L'application vise une architecture web monolithique rendue côté serveur avec Laravel et Blade, enrichie par Alpine.js pour les interactions légères (filtres du catalogue, estimateur de durée, modales).

```text
Visiteur / Agent de location / Administrateur
                      |
         Navigateur web responsive
   Blade + Tailwind CSS / Preline + Alpine.js
                      |
                Routes Laravel
                      |
       Contrôleurs + Form Requests
                      |
            Services + Policies
                      |
             Modèles Eloquent
                      |
                    MySQL
```

## Responsabilités des couches

- **Présentation :** vues Blade responsive et interactions Alpine.js.
- **Routage et contrôle :** routes Laravel et contrôleurs minces.
- **Validation :** Form Requests vérifiant les formats, unicités et bornes métier.
- **Logique métier :** Services dédiés (détection de chevauchement de contrats, calcul serveur du montant total, vérification de validité du permis, mise à jour de statut et kilométrage à la clôture).
- **Autorisations :** Policies distinguant `admin` et `agent`.
- **Données :** modèles Eloquent et base MySQL (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location` + table standard `users`).

## API future

Laravel Sanctum exposera une API versionnée (`/api/v1/*`) au Sprint 5 pour préparer un futur client mobile (NativePHP ou Kotlin).

## État d'implémentation

À la clôture documentaire du Sprint 0, le code Laravel (`src/`) n'est pas encore initialisé. Les fondations techniques (US-01 à US-05) seront implémentées en prérequis du Sprint 1.

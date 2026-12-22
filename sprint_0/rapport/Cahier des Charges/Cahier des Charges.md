# Cahier des charges — Service de Location de Voitures

## 1. Contexte et enjeux

La gestion manuelle d'une agence de location de voitures (papiers, tableurs dispersés) expose à des erreurs de planification, de tarification et de suivi administratif. **Service de Location de Voitures (AutoLoc)** centralise le parc automobile, les locataires et les contrats de location dans une application web fiable.

## 2. Utilisateurs

- **Visiteur :** consulte le catalogue des véhicules disponibles, filtre et estime un tarif.
- **Agent de location :** gère les fiches des locataires, vérifie les permis, crée et clôture les contrats.
- **Administrateur :** gère les catégories, les véhicules, les comptes, les rôles et le tableau de bord.

## 3. Besoins fonctionnels du MVP

- Consulter les catégories actives et les véhicules actifs disponibles sans compte.
- Rechercher et filtrer les véhicules (catégorie, carburant, boîte de vitesse, mot-clé).
- Gérer les catégories de véhicules (`categorie_vehicule`) en CRUD complet.
- Gérer les véhicules (`vehicule`) en CRUD complet avec suivi du statut (`disponible`, `loue`, `en_maintenance`, `indisponible`).
- Gérer les locataires (`locataire`) avec suivi de la validité du permis et historique des contrats.
- Gérer les contrats de location (`contrat_location`) : création, démarrage, clôture avec kilométrage retour, annulation et fiche imprimable.
- Consulter un tableau de bord récapitulatif et exposer une API Sanctum pour futur client mobile.

## 4. Règles métier critiques

- Unicités : nom de catégorie, immatriculation, email, CIN/passeport, numéro de permis, numéro de contrat.
- Intégrité (`onDelete('restrict')`) : suppression bloquée d'une catégorie ayant des véhicules, d'un véhicule ou d'un locataire ayant des contrats.
- Absence de chevauchement entre contrats actifs (`en_attente`, `en_cours`) pour un même véhicule.
- Locataire actif et permis non expiré requis pour créer un contrat.
- `prix_jour_applique` figé à la signature ; `montant_total` calculé côté serveur.
- Clôture : `date_retour_reelle` renseignée, `kilometrage_retour >= kilometrage_depart` et véhicule remis à `disponible`.

## 5. Hors périmètre MVP

Paiement en ligne, facturation fiscale avancée, suivi des sinistres et assurances détaillées, géolocalisation GPS temps réel et application mobile native.

## 6. Contraintes techniques

Laravel (PHP 8.3+), MySQL 8.0+ (bases `location_voitures` et `location_voitures_test`), Blade, Tailwind CSS, Preline UI, Alpine.js, authentification/rôles/Policies, API Sanctum et approche TDD (PHPUnit / Pest).

## 7. Planning et état

Le [Product Backlog](../../scrum/product-backlog.md) planifie **22 User Stories (93 points)** sur 6 sprints. L'état vérifié du Sprint 0 est consigné dans le [PV de revue](../../sprints/pv-review-0.md).

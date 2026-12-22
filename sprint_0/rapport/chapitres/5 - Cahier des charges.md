# Cahier des charges

## Objectifs fonctionnels

- Permettre à chaque acteur d'accéder uniquement aux fonctionnalités liées à son rôle.
- Proposer un catalogue public affichant les catégories actives et les véhicules actifs disponibles.
- Permettre la recherche par mot-clé et le filtrage par catégorie, carburant et boîte de vitesse.
- Gérer les catégories de véhicules (`categorie_vehicule`) avec blocage de suppression si des véhicules y sont rattachés.
- Gérer les véhicules (`vehicule`) avec immatriculation unique, tarif journalier strictement positif et gestion des statuts (`disponible`, `loue`, `en_maintenance`, `indisponible`).
- Gérer les locataires (`locataire`) avec unicité de l'email, du CIN ou passeport et du numéro de permis, ainsi que vérification de la date d'expiration du permis.
- Gérer le cycle complet des contrats de location (`contrat_location`) : création sans chevauchement de dates, tarif figé à la signature, calcul côté serveur du montant total, démarrage, clôture avec kilométrage retour supérieur ou égal au kilométrage départ et annulation.
- Fournir un tableau de bord récapitulatif et exposer une API Sanctum sous `/api/v1/*` pour un futur client mobile.

## Contraintes techniques

- Utiliser PHP 8.3+, Laravel et une architecture MVC avec contrôleurs minces, Form Requests, Services et Policies.
- Utiliser Blade pour le rendu serveur, accompagné de Tailwind CSS, Preline UI et Alpine.js.
- Utiliser MySQL 8.0+ pour la persistance des quatre tables métier et des tables d'authentification Laravel, avec deux bases distinctes (`location_voitures` et `location_voitures_test`).
- Appliquer les règles de sécurité (mots de passe hachés, rôles `admin` et `agent`, aucun secret versionné).
- Développer selon le cycle TDD avec PHPUnit ou Pest.

Le paiement en ligne, la facturation fiscale avancée, la gestion des sinistres, le suivi GPS temps réel et l'application mobile native sont hors périmètre du MVP. Le détail figure dans le [cahier des charges détaillé](../Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la [note de cadrage](../../docs/cadrage/note-cadrage.md).

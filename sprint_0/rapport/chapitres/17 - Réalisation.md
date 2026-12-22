# Réalisation

L'application sera développée par incréments selon le [Product Backlog](../../scrum/product-backlog.md), en suivant le cycle TDD (Red, Green, Refactor), avec des contrôleurs minces, des Form Requests pour la validation, des Services pour les règles métier critiques et des Policies pour les autorisations.

## Sprint 0 — Fondations

Le Sprint 0 documentaire et conception est réalisé : cadrage, vision produit, backlog Scrum (22 User Stories, 93 points), carte d'empathie, personas (à confirmer), user flow, UI kit, maquette HTML interactive, rapport modulaire et présentations Marp. Le détail est consigné dans le [PV de revue](../../sprints/pv-review-0.md) et la [rétrospective](../../sprints/retrospective-0.md). Le socle technique Laravel (`src/`), les bases MySQL (`location_voitures` et `location_voitures_test`), les migrations des quatre tables, l'authentification et le layout Blade responsive (US-01 à US-05) restent à implémenter en prérequis du Sprint 1.

## Sprint 1 — Catégories de véhicules et parc automobile

L'administrateur gère les catégories (`categorie_vehicule`) et les véhicules (`vehicule`) en CRUD complet, avec unicité de l'immatriculation, contrôle des statuts et blocage de suppression lorsqu'un enregistrement est lié. Un écran de filtrage par catégorie, statut, carburant, boîte et mot-clé accélère l'exploitation quotidienne.

## Sprint 2 — Catalogue public et filtres

Le visiteur accède sans compte aux catégories actives et aux véhicules actifs disponibles, filtre facilement le parc avec un état vide clair, consulte la fiche technique détaillée et simule une durée de location avant de contacter l'agence.

## Sprint 3 — Gestion des locataires

L'agent et l'administrateur gèrent les fiches `locataire` avec unicité de l'email, du CIN ou passeport et du numéro de permis. Le système met en évidence tout permis expiré et affiche l'historique des contrats rattachés à chaque client.

## Sprint 4 — Contrats de location et retours

La création d'un `contrat_location` vérifie côté serveur la disponibilité du véhicule (absence de chevauchement avec tout contrat `en_attente` ou `en_cours`), l'éligibilité du locataire (actif et permis valide), fige `prix_jour_applique` et calcule `montant_total`. À la clôture, la date de retour réelle et le kilométrage retour (`>= kilometrage_depart`) mettent à jour le véhicule et le libèrent.

## Sprint 5 — Tableau de bord, API Sanctum et tests

L'administrateur consulte les compteurs du parc, les contrats en cours, les retours attendus et le total cumulé calculé. Une API Sanctum sous `/api/v1/*` expose les quatre ressources pour un futur client mobile, et la campagne de tests automatisés consolide l'ensemble des règles critiques.

## État d'avancement honnête

À ce jour, seuls les livrables de cadrage, de conception, la maquette HTML interactive, les présentations et le rapport Sprint 0 sont produits. Aucun code Laravel n'existe encore dans `src/` : aucune User Story ni aucun test PHPUnit ne sont déclarés terminés tant que le code correspondant n'est pas implémenté et exécuté.

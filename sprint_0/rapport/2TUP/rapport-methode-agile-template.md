# Organisation de l'analyse en branches — Service de Location de Voitures

Ce document présente les besoins et la solution selon deux axes complémentaires inspirés de la démarche 2TUP : la **branche fonctionnelle** et la **branche technique**.

La réalisation effective du projet est pilotée via le Product Backlog Scrum de **Service de Location de Voitures** (22 User Stories, 93 points).

## Branche fonctionnelle

Elle décrit les acteurs (visiteur, agent de location, administrateur), leurs parcours et les règles métier autour des 4 entités (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`).

## Branche technique

Elle décrit l'architecture Laravel cible, le schéma MySQL relationnel, les couches applicatives (Contrôleurs, FormRequests, Services, Policies, Modèles Eloquent) et la stratégie de tests TDD.

## Convergence vers la réalisation

La conception rapproche les deux branches grâce au user flow, au diagramme de classes et à la maquette HTML interactive. Au Sprint 0, la documentation et la maquette sont prêtes ; l'implémentation du code `src/` suivra le backlog en incréments TDD.

![Schéma général de la démarche 2TUP](../assets/images.jpg)

*Schéma générique de la démarche 2TUP illustrant l'organisation du rapport.*

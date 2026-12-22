# Rapport de Projet : Service de Location de Voitures (AutoLoc)

> Document consolidé généré automatiquement.

> Date de génération : 2026-12-21

# Remerciements

Je tiens à exprimer ma sincère gratitude envers toutes les personnes qui contribuent à l'aboutissement de ce projet fil rouge de fin de formation.

En premier lieu, j'adresse mes remerciements à mon encadrant pédagogique, [Nom à compléter], pour son accompagnement, ses conseils méthodologiques et ses retours constructifs tout au long de la conduite du projet.

Je remercie également l'ensemble de l'équipe pédagogique et administrative de Solicode Tanger pour la qualité de la formation en Développement Mobile, qui m'a permis d'acquérir les bases techniques et méthodologiques mobilisées dans ce travail.

Ma reconnaissance va enfin à mes camarades de promotion pour le partage de connaissances et l'entraide, ainsi qu'à ma famille pour son soutien constant.

Merci à tous.

# Table des matières

- [1 - Remerciements](#remerciements)
- [2 - Table des matières](#table-des-matières)
- [3 - Introduction](#introduction)
- [4 - Contexte du projet](#contexte-du-projet)
- [5 - Cahier des charges](#cahier-des-charges)
- [6 - Méthodologie de travail](#méthodologie-de-travail)
- [7 - Méthode de travail](#méthode-de-travail)
- [8 - Design thinking](#design-thinking)
- [9 - Planification](#planification)
- [10 - Carte d'empathie](#carte-dempathie)
- [11 - Définition du problème](#définition-du-problème)
- [12 - Idéation](#idéation)
- [13 - Diagramme de cas d'utilisation](#diagramme-de-cas-dutilisation)
- [14 - Conception](#conception)
- [15 - Diagramme de classes](#diagramme-de-classes)
- [16 - Maquettes](#maquettes)
- [17 - Réalisation](#réalisation)
- [18 - Interfaces](#interfaces)
- [19 - Conclusion](#conclusion)

# Introduction

Le projet **Service de Location de Voitures (AutoLoc)** est un projet fil rouge réalisé dans le cadre de la formation Développement Mobile à Solicode Tanger. Il vise à doter une agence de location automobile d'un outil unique permettant de gérer son parc par catégorie de véhicule, de suivre ses locataires et de piloter l'ensemble des contrats de location.

Ce rapport présente l'organisation complète du projet sur six sprints : fondations techniques, gestion des catégories et du parc automobile, catalogue public filtrable, gestion des locataires, contrats de location et clôture des retours, puis tableau de bord, API Sanctum et campagne de tests. L'état d'avancement réel est précisé au chapitre Réalisation.

Le cœur métier s'appuie sur quatre tables relationnelles complémentaires : `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`. Les principaux acteurs sont le visiteur (qui consulte le catalogue public disponible), l'agent de location (qui gère les locataires et les contrats) et l'administrateur (qui pilote les catégories, le parc, les comptes et les indicateurs).

Le projet est structuré de manière progressive en s'appuyant sur Scrum, une analyse en deux branches inspirée de 2TUP et une démarche Design Thinking centrée sur l'utilisateur.

# Contexte du projet

Dans de nombreuses agences de location de voitures, le suivi des véhicules, des clients et des contrats repose encore sur des supports papier, des tableurs isolés ou des échanges téléphoniques. Cette dispersion engendre des risques concrets : double réservation d'une voiture sur une même période, oubli de vérification d'un permis expiré, erreurs dans le calcul du montant total ou perte d'historique tarifaire lorsque les prix évoluent.

**Service de Location de Voitures (AutoLoc)** répond au besoin de centraliser et fiabiliser ces opérations dans une application web claire et responsive, tout en préparant une future déclinaison mobile via une API sécurisée.

Les utilisateurs concernés sont les visiteurs cherchant un véhicule disponible, les agents assurant la gestion quotidienne des locataires et des contrats, et les administrateurs supervisant le parc et la qualité des données.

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

Le paiement en ligne, la facturation fiscale avancée, la gestion des sinistres, le suivi GPS temps réel et l'application mobile native sont hors périmètre du MVP. Le détail figure dans le [cahier des charges détaillé](Cahier%20des%20Charges/Cahier%20des%20Charges.md) et la [note de cadrage](../docs/cadrage/note-cadrage.md).

# Méthodologie de travail

Le projet est conduit selon deux axes complémentaires inspirés de la démarche 2TUP : la **branche fonctionnelle** recense les acteurs, les parcours utilisateurs et les règles métier autour des quatre tables, tandis que la **branche technique** définit l'architecture Laravel cible, les choix de données et la stratégie de tests.

L'organisation opérationnelle s'appuie sur Scrum, et la réflexion centrée utilisateur suit les étapes du Design Thinking. Le détail de cette organisation figure dans [Organisation de l'analyse en branches](2TUP/rapport-methode-agile-template.md).

# Méthode de travail

## La méthode SCRUM

La méthodologie Scrum permet de livrer le **Service de Location de Voitures** par incréments successifs. Chaque sprint produit un ensemble de fonctionnalités priorisées, testées et vérifiées en revue.

![Méthodologie Scrum](assets/scrum.png)

*Figure : La méthode SCRUM*

**Piliers Scrum :**

- **Transparence** : visibilité claire sur le backlog, l'avancement et les règles d'acceptation.
- **Inspection** : vérification régulière à la fin de chaque sprint lors de la revue.
- **Adaptation** : ajustement des priorités et des pratiques à partir de la rétrospective.

### Organisation du projet en six sprints

Le [Product Backlog](../scrum/product-backlog.md) prévoit **22 User Stories et 93 points** répartis en six sprints : fondations (18 points), catégories et parc automobile (16 points), catalogue public (11 points), gestion des locataires (11 points), contrats de location et retours (19 points), puis tableau de bord, API Sanctum et campagne de tests (18 points).

Le backlog est priorisé selon MoSCoW : Must Have (67 points), Should Have (23 points) et Could Have (3 points), les évolutions hors MVP étant classées Won't Have. Les bilans du Sprint 0 sont consignés dans le [PV de revue](../sprints/pv-review-0.md) et la [rétrospective](../sprints/retrospective-0.md).

# Design thinking

L'adoption du Design Thinking complète Scrum en plaçant les besoins réels des visiteurs, des agents de location et des administrateurs au cœur de la conception.

![Design Thinking](assets/design_thinking.png
)

*Figure : Méthodologie Design Thinking*

## Les étapes du Design Thinking

- **Empathie (Empathize)** : comprendre les difficultés quotidiennes des clients et des équipes d'agence.
- **Définition du problème (Define)** : formuler clairement les freins et les risques opérationnels.
- **Idéation (Ideate)** : imaginer les règles et parcours les plus simples pour sécuriser la location.
- **Prototype** : matérialiser l'expérience dans une maquette interactive navigable.
- **Test** : vérifier le prototype techniquement puis recueillir les retours d'utilisateurs réels.

Pour ce projet, la [carte d'empathie](../docs/analyse/empathie.md) et les [personas](../docs/analyse/personas.md) posent des hypothèses structurées **à confirmer par des entretiens terrain**. Le prototype est disponible dans la maquette HTML interactive ; voir également [Design Thinking — Service de Location de Voitures](design_thinking/design_thinking.md).

# Planification

Le [Product Backlog](../scrum/product-backlog.md) regroupe **22 User Stories et 93 points**, formulées selon le modèle « En tant que [Persona], je veux [Action] afin de [Bénéfice] », évaluées selon les critères INVEST et priorisées en MoSCoW.

Quatre grands blocs (epics) structurent le projet : parc automobile et catalogue public, gestion des locataires, contrats de location et retours, puis fondations, tableau de bord et API. La priorité Must Have concentre 67 points, Should Have 23 points et Could Have 3 points.

La répartition prévisionnelle sur six sprints est la suivante :

- Sprint 0 — Fondations : socle Laravel, bases MySQL dev et test, migrations des quatre tables, authentification, rôles et layout responsive — 18 points.
- Sprint 1 — Catégories de véhicules et gestion du parc automobile — 16 points.
- Sprint 2 — Catalogue public et filtres de disponibilité — 11 points.
- Sprint 3 — Gestion des locataires et vérification des permis — 11 points.
- Sprint 4 — Contrats de location, anti-chevauchement et clôture des retours — 19 points.
- Sprint 5 — Tableau de bord, API Sanctum, tests et polish — 18 points.

Au Sprint 0, la documentation, la conception et la maquette interactive sont produites ; les fondations techniques (US-01 à US-05) constituent le prérequis immédiat du Sprint 1.

# Carte d'empathie

La carte d'empathie ci-dessous synthétise des **hypothèses initiales** pour les trois profils cibles du projet (détail dans [empathie](../docs/analyse/empathie.md) et [personas](../docs/analyse/personas.md)). Aucune interview terrain n'est encore consignée ; ces hypothèses devront être confirmées auprès d'utilisateurs réels avant les sprints métier.

## Visiteur (client potentiel)

- **Voit** : des offres dispersées sans information claire sur la disponibilité réelle ou la boîte de vitesse.
- **Entend** : des tarifs variables selon les interlocuteurs et des conditions de location peu explicites.
- **Pense** : à comparer rapidement les catégories et estimer son budget total sur la durée souhaitée.
- **Ressent** : de l'hésitation et une perte de temps lorsqu'il doit appeler pour vérifier un tarif ou une disponibilité.

Ses douleurs principales sont l'absence de catalogue filtrable à jour et le manque de visibilité immédiate sur le coût journalier.

## Agent de location

- **Voit** : des fiches papier, des copies de permis et un planning manuel à vérifier avant chaque départ.
- **Entend** : des demandes urgentes de disponibilité et des retours clients nécessitant un relevé de kilométrage.
- **Pense** : à éviter les doubles réservations, vérifier la validité du permis et calculer le juste montant.
- **Ressent** : de la tension aux heures de pointe face au risque d'erreur manuelle.

Ses douleurs principales sont le risque de chevauchement entre deux contrats, l'oubli d'un permis expiré et le suivi du kilométrage.

## Administrateur d'agence

- **Voit** : l'ensemble des catégories, des véhicules, des locataires et des contrats de l'agence.
- **Entend** : les signalements de maintenance et les demandes de mise à jour tarifaire.
- **Pense** : à préserver l'intégrité des données historiques et la rentabilité du parc.
- **Ressent** : une charge mentale si aucune règle automatique ne protège les enregistrements liés.

# Définition du problème

La gestion quotidienne d'un service de location de voitures repose sur trois informations étroitement liées : l'état réel de chaque véhicule, la conformité administrative de chaque locataire et l'absence de conflit temporel sur les contrats. Lorsqu'elles sont gérées dans des supports séparés, les doubles réservations, les erreurs de calcul de montant total, les oublis de permis expiré et la perte d'historique tarifaire deviennent fréquents.

**Service de Location de Voitures (AutoLoc)** répond à ce problème en réunissant ces trois dimensions dans une seule plateforme structurée autour des rôles visiteur, agent de location et administrateur.

# Idéation

Les idées retenues pour le MVP s'articulent autour des quatre tables métier afin d'apporter une valeur immédiate et testable :

- un catalogue public des véhicules actifs disponibles, filtrable par catégorie, carburant, boîte de vitesse et mot-clé, avec état vide explicite ;
- une fiche détaillée véhicule accompagnée d'un estimateur de durée et de coût ;
- une gestion complète des catégories de véhicules et des véhicules avec blocage de suppression lorsqu'ils sont référencés ;
- une fiche locataire centralisée contrôlant l'unicité (email, CIN ou passeport, numéro de permis) et alertant sur tout permis expiré ;
- un cycle de vie complet des contrats de location garantissant l'absence de chevauchement, le tarif figé à la signature, le calcul serveur du montant total et la cohérence du kilométrage au retour ;
- un tableau de bord de suivi synthétique et une API Sanctum préparant une future application mobile.

Le paiement en ligne, la facturation fiscale complète, les sinistres et assurances détaillées ainsi que le suivi GPS temps réel sont volontairement exclus du MVP.

# Diagramme de cas d'utilisation

```mermaid
flowchart LR
    Visiteur[Visiteur]
    Agent[Agent de location]
    Admin[Administrateur]

    UC1[Consulter les véhicules disponibles]
    UC2[Rechercher et filtrer le catalogue]
    UC3[Consulter la fiche et estimer le coût]
    UC4[Gérer les locataires et vérifier le permis]
    UC5[Créer un contrat de location]
    UC6[Clôturer ou annuler un contrat]
    UC7[Gérer les catégories de véhicules]
    UC8[Gérer le parc automobile]
    UC9[Consulter le tableau de bord et les comptes]

    Visiteur --> UC1
    Visiteur --> UC2
    Visiteur --> UC3
    Agent --> UC1
    Agent --> UC2
    Agent --> UC4
    Agent --> UC5
    Agent --> UC6
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
```

*Figure : diagramme de cas d'utilisation du Service de Location de Voitures.*

# Conception

La conception rapproche la branche fonctionnelle (acteurs, parcours, règles anti-erreur) et la branche technique (application Laravel monolithique rendue côté serveur, MySQL, Blade et Alpine.js).

Le modèle métier cible compte exactement **quatre tables principales** : `categorie_vehicule` pour regrouper les familles de voitures et leurs tarifs de référence, `vehicule` pour décrire le parc automobile et son statut, `locataire` pour conserver les coordonnées et informations de permis, et `contrat_location` pour suivre chaque location du départ à la clôture. La table standard `users` de Laravel assure l'authentification des comptes `admin` et `agent`.

La stack cible est détaillée dans la [Branche technique](Branch_Technique/branch_tecnique.md) et l'[Architecture du système](architecture_du_system/architecture_du_system.md). Les parcours utilisateurs complets figurent dans [user flow](../docs/conception/user-flow.md).

# Diagramme de classes

```mermaid
classDiagram
    CategorieVehicule "1" --> "*" Vehicule : classe
    Locataire "1" --> "*" ContratLocation : signe
    Vehicule "1" --> "*" ContratLocation : fait l objet de
```

*Figure : relations entre les quatre classes métier principales (source complète avec attributs : [diagramme-de-classes.mmd](assets/diagramme-de-classes.mmd)).*

Ces relations sont traduites en base MySQL par des clés étrangères avec contrainte `onDelete('restrict')` afin d'empêcher la suppression d'une catégorie contenant des véhicules, d'un véhicule ou d'un locataire référencé par un contrat. Des contraintes d'unicité protègent le nom de catégorie, l'immatriculation, l'email, le CIN ou passeport, le numéro de permis et le numéro de contrat. Enfin, le tarif journalier appliqué est figé à la signature (`prix_jour_applique`) et le montant total est calculé côté serveur.

# Maquettes

La maquette interactive du [catalogue et de la vue agence](../docs/conception/maquettes/index.html) a été réalisée en HTML, Tailwind CSS et Alpine.js. Elle intègre des illustrations vectorielles SVG autonomes afin d'assurer un rendu net même hors ligne.

Elle met en scène les quatre tables métier à travers des données d'exemple clairement identifiées :

- une barre de recherche insensible aux accents et des filtres combinables par catégorie, carburant, boîte de vitesse et disponibilité ;
- un état vide explicite avec bouton de réinitialisation des filtres ;
- une modale de fiche détaillée intégrant un estimateur dynamique du coût de location selon les dates choisies (avec alerte si la date de fin précède la date de début) ;
- une section de synthèse présentant des compteurs d'exemple pour `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`, ainsi qu'un tableau illustratif des derniers contrats.

La charte visuelle et les tokens de style sont documentés dans l'[UI kit](../docs/conception/ui-kit.md). Cette maquette sert de référence graphique pour les futures vues Blade de l'application.

# Réalisation

L'application sera développée par incréments selon le [Product Backlog](../scrum/product-backlog.md), en suivant le cycle TDD (Red, Green, Refactor), avec des contrôleurs minces, des Form Requests pour la validation, des Services pour les règles métier critiques et des Policies pour les autorisations.

## Sprint 0 — Fondations

Le Sprint 0 documentaire et conception est réalisé : cadrage, vision produit, backlog Scrum (22 User Stories, 93 points), carte d'empathie, personas (à confirmer), user flow, UI kit, maquette HTML interactive, rapport modulaire et présentations Marp. Le détail est consigné dans le [PV de revue](../sprints/pv-review-0.md) et la [rétrospective](../sprints/retrospective-0.md). Le socle technique Laravel (`src/`), les bases MySQL (`location_voitures` et `location_voitures_test`), les migrations des quatre tables, l'authentification et le layout Blade responsive (US-01 à US-05) restent à implémenter en prérequis du Sprint 1.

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

# Interfaces

L'interface cible repose sur un rendu serveur Laravel Blade stylisé avec Tailwind CSS et Preline UI, complété par Alpine.js pour les interactions côté client (filtres dynamiques du catalogue, estimateur de durée, modales et menu mobile) sans recourir à une SPA lourde.

La maquette HTML interactive ([index.html](../docs/conception/maquettes/index.html)) illustre cette direction visuelle : palette bleu nuit automobile et bleu dynamique, typographie lisible, cartes responsives adaptées du mobile au bureau et mise en avant claire des statuts de disponibilité et de contrat. Les règles graphiques complètes sont décrites dans l'[UI kit](../docs/conception/ui-kit.md) et les [parcours utilisateur](../docs/conception/user-flow.md).

# Conclusion

Le projet **Service de Location de Voitures (AutoLoc)** propose une solution claire et progressive pour centraliser la gestion du parc automobile, des locataires et des contrats de location autour de quatre tables métier cohérentes : `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`.

Au terme de cette préparation du Sprint 0, l'ensemble du cadrage, de la modélisation, du Product Backlog Scrum (22 User Stories, 93 points sur six sprints), de la conception UX, de la maquette interactive hors ligne, des présentations et du rapport modulaire est en place. Les limites réelles restent clairement identifiées : les hypothèses d'empathie doivent être confirmées sur le terrain et le socle Laravel (`src/`) reste à initialiser.

Les prochaines étapes consistent à compléter les informations personnelles du dépôt, puis à implémenter en TDD les fondations US-01 à US-05 avant d'enchaîner les sprints métier 1 à 5 jusqu'au tableau de bord et à l'API Sanctum préparant la future application mobile.

### Une fondation claire et réaliste pour construire un service fiable, sprint après sprint.


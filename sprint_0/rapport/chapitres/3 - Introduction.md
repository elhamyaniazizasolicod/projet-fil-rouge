# Introduction

Le projet **Service de Location de Voitures (AutoLoc)** est un projet fil rouge réalisé dans le cadre de la formation Développement Mobile à Solicode Tanger. Il vise à doter une agence de location automobile d'un outil unique permettant de gérer son parc par catégorie de véhicule, de suivre ses locataires et de piloter l'ensemble des contrats de location.

Ce rapport présente l'organisation complète du projet sur six sprints : fondations techniques, gestion des catégories et du parc automobile, catalogue public filtrable, gestion des locataires, contrats de location et clôture des retours, puis tableau de bord, API Sanctum et campagne de tests. L'état d'avancement réel est précisé au chapitre Réalisation.

Le cœur métier s'appuie sur quatre tables relationnelles complémentaires : `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`. Les principaux acteurs sont le visiteur (qui consulte le catalogue public disponible), l'agent de location (qui gère les locataires et les contrats) et l'administrateur (qui pilote les catégories, le parc, les comptes et les indicateurs).

Le projet est structuré de manière progressive en s'appuyant sur Scrum, une analyse en deux branches inspirée de 2TUP et une démarche Design Thinking centrée sur l'utilisateur.

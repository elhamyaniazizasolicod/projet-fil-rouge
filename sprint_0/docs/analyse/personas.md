# Personas — Service de Location de Voitures

Ces trois personas correspondent aux rôles fonctionnels du projet : **Visiteur**, **Agent de location** et **Administrateur**. Ils sont dérivés des hypothèses de la [carte d'empathie](empathie.md) et restent **à confirmer par des entretiens réels**.

## 1. Le Visiteur (client potentiel)

- **Rôle :** espace public, sans authentification.
- **Objectif :** trouver rapidement un véhicule disponible correspondant à son budget et à ses besoins de déplacement.
- **Tâches :** parcourir les catégories actives, rechercher par marque ou modèle, filtrer par catégorie/carburant/boîte, consulter une fiche détaillée, estimer le coût sur quelques jours.
- **Besoins :** ne voir que les véhicules actifs et disponibles, accéder à des fiches complètes (places, carburant, boîte, prix/jour), disposer d'un état vide explicite avec réinitialisation des filtres.
- **Freins potentiels :** trop de critères complexes, informations techniques absentes, tarifs peu lisibles.
- **Critère de succès :** il identifie un véhicule adapté et comprend son tarif journalier estimé en quelques clics.

## 2. L'Agent de location

- **Rôle :** compte authentifié `agent`.
- **Objectif :** enregistrer les locataires et émettre ou clôturer les contrats rapidement et sans erreur.
- **Tâches :** créer/modifier/rechercher des fiches locataires, vérifier la validité du permis, créer un contrat de location, suivre les contrats `en_attente` et `en_cours`, enregistrer le retour (date réelle, kilométrage retour), annuler un contrat si nécessaire.
- **Besoins :** contrôle automatique anti-chevauchement, alerte claire en cas de permis expiré ou de locataire inactif, calcul serveur fiable du montant total, fiche contrat imprimable.
- **Freins potentiels :** formulaires trop longs, messages d'erreur peu explicites en cas de conflit de dates ou de kilométrage incohérent.
- **Critère de succès :** il crée un contrat valide en moins d'une minute et le système bloque toute double réservation.

## 3. L'Administrateur d'agence

- **Rôle :** compte authentifié `admin`.
- **Objectif :** piloter le parc automobile, les catégories, les accès et la qualité des données.
- **Tâches :** CRUD des catégories de véhicules et des véhicules, gestion des statuts (`disponible`, `loue`, `en_maintenance`, `indisponible`), gestion des comptes/rôles, consultation du tableau de bord et de l'historique des contrats.
- **Besoins :** blocage automatique de suppression des enregistrements référencés (`onDelete('restrict')`), séparation claire entre véhicules actifs et inactifs, indicateurs synthétiques calculés automatiquement.
- **Freins potentiels :** perte d'historique tarifaire si un prix est modifié, manque de visibilité sur les véhicules bloqués en maintenance.
- **Critère de succès :** aucune donnée liée n'est supprimée par erreur et le tableau de bord reflète fidèlement l'état du parc et des contrats.

## 4. Correspondance personas et sprints

- **Visiteur :** Sprint 2 (catalogue public et filtres).
- **Agent de location :** Sprint 3 (locataires) et Sprint 4 (contrats et clôture des retours).
- **Administrateur :** Sprint 1 (catégories et véhicules), Sprint 5 (tableau de bord et API).
- **Les trois profils** s'appuient sur les fondations du Sprint 0 : migrations des 4 tables, authentification, rôles et layout responsive.

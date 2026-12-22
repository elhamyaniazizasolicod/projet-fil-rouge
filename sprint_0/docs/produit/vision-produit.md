# Vision produit — Service de Location de Voitures

Ce document formalise la vision produit du projet fil rouge **Service de Location de Voitures**, articulé autour des 4 entités métier : `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`.

## 1. Vision

Gérer le parc automobile, suivre les locataires et piloter les contrats de location — en un seul endroit.

En une phrase : permettre à une agence de location de voitures de présenter ses véhicules disponibles par catégorie, de sécuriser le suivi des locataires et de leurs permis, et d'émettre ou clôturer des contrats fiables sans double réservation ni erreur de tarification.

## 2. Point of View

- **Qui :** le gérant ou l'agent d'une agence de location de voitures, ainsi que le client qui cherche un véhicule adapté à son besoin et à son budget.
- **Besoin :** disposer d'un outil unique reliant l'état réel du parc, les informations légales du locataire et la validité temporelle et financière de chaque contrat.
- **Pourquoi nous :** les règles critiques (anti-chevauchement, validité du permis, calcul serveur du montant total, intégrité des suppressions, kilométrage cohérent au retour) sont garanties et testées automatiquement.

## 3. Proposition de valeur

- **Pour le visiteur :** consulter rapidement les véhicules disponibles, filtrer par catégorie, carburant et boîte de vitesse, et estimer un budget journalier.
- **Pour l'agent de location :** créer ou clôturer un contrat en quelques clics avec contrôle automatique de la disponibilité du véhicule et du permis du locataire.
- **Pour l'administrateur :** piloter les catégories, le parc automobile, les comptes et les indicateurs de suivi en lecture claire.

## 4. Hors vision du MVP

- Paiement en ligne par carte bancaire et caution bancaire dématérialisée.
- Facturation fiscale avancée, gestion des sinistres et assurances détaillées.
- Suivi GPS temps réel des véhicules et application mobile native.

Ces thèmes constituent des évolutions post-MVP possibles (via l'API Sanctum prévue au Sprint 5), et non des promesses de la première version.

## 5. Objectifs produit

- Offrir un catalogue public lisible, limité aux véhicules actifs et disponibles.
- Empêcher toute double réservation d'un véhicule sur des dates qui se chevauchent.
- Garantir la validité des locataires (compte actif, permis non expiré) à la signature d'un contrat.
- Garantir l'exactitude financière en figeant `prix_jour_applique` et en calculant `montant_total` côté serveur.
- Assurer une traçabilité propre des départs et des retours (dates et kilométrage).
- Livrer chaque sprint avec une suite de tests automatisés au vert (`php artisan test`).

## 6. Indicateurs envisagés (à mesurer après mise en ligne, non mesurés à ce jour)

- Taux d'occupation du parc (nombre de véhicules `loue` / total des véhicules actifs).
- Nombre de contrats clôturés sans écart de kilométrage ou retard non documenté.
- Temps moyen de création d'un contrat par un agent.

*Aucun chiffre de résultat n'est inventé : ces indicateurs sont des cibles de suivi futures.*

## 7. Chaîne de confiance du produit

- Aucun chevauchement de contrats actifs sur un même véhicule.
- Tarif journalier figé à la signature (`prix_jour_applique`) et montant calculé côté serveur.
- Vérification systématique de la date d'expiration du permis avant toute ouverture de contrat.
- Suppression bloquée (`onDelete('restrict')`) pour toute catégorie, tout véhicule ou tout locataire encore lié.
- Validation stricte du kilométrage retour (`>= kilometrage_depart`) à la clôture.

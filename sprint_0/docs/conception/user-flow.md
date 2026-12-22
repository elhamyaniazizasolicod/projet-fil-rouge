# User Flow — Service de Location de Voitures

Ce document décrit les parcours principaux du MVP, prototypés en partie dans la maquette interactive (`docs/conception/maquettes/index.html`) et couvrant les 4 tables métier (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`).

## 1. Découverte publique du parc (Visiteur, sans compte)

1. Arriver sur la page d'accueil présentant les catégories actives et le parc disponible.
2. Rechercher par mot-clé (marque, modèle) ou filtrer par catégorie, carburant et boîte de vitesse.
3. Lire la grille des résultats : seuls les véhicules actifs s'affichent.
4. Ouvrir la fiche détaillée d'un véhicule : caractéristiques, nombre de places, tarif journalier, statut.
5. Tester l'estimateur de coût en choisissant une date de début et une date de fin.
6. Si aucun véhicule ne correspond : état vide explicite avec bouton « Réinitialiser les filtres ».

## 2. Gestion des catégories et des véhicules (Administrateur)

1. Se connecter avec le rôle `admin`.
2. Créer ou modifier une **catégorie de véhicule** (nom unique, description, tarif de référence, actif).
3. Tenter de supprimer une catégorie liée à au moins un véhicule : la suppression est bloquée (`onDelete('restrict')`).
4. Ajouter ou modifier un **véhicule** rattaché à une catégorie (immatriculation unique, marque, modèle, année, carburant, boîte, places, prix/jour, kilométrage, statut).
5. Passer un véhicule en `en_maintenance` ou `indisponible` : il disparaît des véhicules disponibles du catalogue public.
6. Tenter de supprimer un véhicule référencé par un contrat : la suppression est bloquée.

## 3. Gestion des locataires (Agent ou Administrateur)

1. Se connecter avec le rôle `agent` ou `admin`.
2. Rechercher un locataire par nom, email, CIN/passeport ou numéro de permis.
3. Créer ou mettre à jour une fiche **locataire** (email, CIN/passeport et numéro de permis uniques, date d'expiration du permis).
4. Visualiser une alerte claire si la date d'expiration du permis est dépassée ou si le compte locataire est désactivé.
5. Consulter l'historique des contrats liés à ce locataire.
6. Tenter de supprimer un locataire ayant des contrats : la suppression est bloquée.

## 4. Création et clôture d'un contrat de location (Agent ou Administrateur)

1. Ouvrir le formulaire de création de **contrat de location**.
2. Sélectionner un **locataire** actif dont le permis est valide à la date de location.
3. Sélectionner un **véhicule** actif non en maintenance et saisir `date_debut` et `date_fin_prevue`.
4. Le serveur vérifie : `date_fin_prevue >= date_debut`, locataire actif, permis valide et **absence de chevauchement** avec tout autre contrat actif (`en_attente`, `en_cours`) pour ce véhicule.
5. Le serveur fige `prix_jour_applique` depuis le véhicule, initialise `kilometrage_depart` et calcule `montant_total` (nb de jours × `prix_jour_applique`).
6. Au départ du véhicule, le contrat passe en statut `en_cours` et le véhicule passe en statut `loue`.
7. À la restitution, l'agent saisit `date_retour_reelle` et `kilometrage_retour` (`>= kilometrage_depart`) : le contrat passe en `termine`, le kilométrage du véhicule est mis à jour et son statut repasse à `disponible`.
8. En cas d'annulation avant départ, le contrat passe en `annule` et ne bloque plus la période du véhicule.

## 5. Tableau de bord et suivi (Administrateur, Sprint 5)

1. Consulter les compteurs du parc : véhicules `disponible`, `loue`, `en_maintenance`, `indisponible`.
2. Consulter les contrats `en_cours` et les retours attendus du jour.
3. Visualiser le total cumulé calculé à partir des contrats `en_cours` / `termine`.

## 6. États et cas limites à gérer dans les écrans

- Aucun résultat après filtrage : message clair + bouton de réinitialisation.
- Véhicule déjà réservé sur la période : refus côté serveur avec message explicite.
- Date de fin antérieure à la date de début : refus de validation.
- Locataire inactif ou permis expiré : création de contrat refusée.
- Kilométrage retour inférieur au kilométrage départ : clôture refusée.
- Suppression d'une catégorie, d'un véhicule ou d'un locataire encore lié : refusée proprement.
- Doublon sur immatriculation, email, CIN/passeport ou numéro de permis : refusé proprement.

# Conception

La conception rapproche la branche fonctionnelle (acteurs, parcours, règles anti-erreur) et la branche technique (application Laravel monolithique rendue côté serveur, MySQL, Blade et Alpine.js).

Le modèle métier cible compte exactement **quatre tables principales** : `categorie_vehicule` pour regrouper les familles de voitures et leurs tarifs de référence, `vehicule` pour décrire le parc automobile et son statut, `locataire` pour conserver les coordonnées et informations de permis, et `contrat_location` pour suivre chaque location du départ à la clôture. La table standard `users` de Laravel assure l'authentification des comptes `admin` et `agent`.

La stack cible est détaillée dans la [Branche technique](../Branch_Technique/branch_tecnique.md) et l'[Architecture du système](../architecture_du_system/architecture_du_system.md). Les parcours utilisateurs complets figurent dans [user flow](../../docs/conception/user-flow.md).

# Carte d'empathie — Service de Location de Voitures

## Source et méthode

- Cette carte d'empathie formalise des **hypothèses initiales** centrées sur les trois profils du projet : le **visiteur / client locataire**, l'**agent de location** et l'**administrateur d'agence**.
- **Limite honnête :** aucun entretien terrain n'est encore consigné dans ce dépôt. Aucun prénom fictif, aucune citation exacte et aucun chiffre inventé ne sont présentés comme réels. Cette carte devra être enrichie et confirmée par des entretiens réels avant les sprints 2 à 4.

## 1. Le visiteur / client locataire (espace public)

- **Ce qu'il voit :** des annonces de véhicules parfois incomplètes, dispersées sur les réseaux sociaux ou par messagerie, sans indication claire de disponibilité.
- **Ce qu'il entend :** des tarifs variables selon les interlocuteurs et des conditions de location peu lisibles à l'avance.
- **Ce qu'il pense :** comparer rapidement les catégories (Économique, SUV, Berline…), vérifier la boîte de vitesse, le carburant et estimer le budget avant de réserver.
- **Ce qu'il ressent :** hésitation et perte de temps lorsqu'il doit écrire ou appeler pour connaître un simple prix journalier ou la disponibilité d'un modèle.
- **Ses douleurs :** absence de catalogue à jour, filtres manquants, informations techniques absentes (places, carburant, boîte), incertitude sur le coût total.
- **Ce qui le soulagerait :** un catalogue public clair, filtrable par catégorie/carburant/boîte, affichant uniquement les véhicules actifs et disponibles avec une fiche complète et un estimateur de durée.

## 2. L'agent de location (espace opérationnel)

- **Ce qu'il voit :** des fiches papier, des copies de permis, un planning manuel et des contrats à rédiger rapidement devant le client.
- **Ce qu'il entend :** des demandes urgentes (« est-ce que cette voiture est libre ce week-end ? ») et des retours clients nécessitant un relevé immédiat.
- **Ce qu'il pense :** éviter la double réservation, ne pas oublier de vérifier la validité du permis et calculer le juste montant sans erreur.
- **Ce qu'il ressent :** stress aux heures de pointe lorsqu'il doit vérifier manuellement la disponibilité d'un véhicule et recopier les mêmes coordonnées à chaque contrat.
- **Ses douleurs :** risque de chevauchement entre deux contrats, erreurs de calcul sur les tarifs journaliers, oubli d'un permis expiré, suivi difficile du kilométrage de départ et de retour.
- **Ce qui le soulagerait :** une fiche locataire réutilisable avec alerte d'expiration du permis, un contrôle automatique anti-chevauchement, un calcul automatique du montant total côté serveur et un écran clair de clôture de contrat.

## 3. L'administrateur d'agence

- **Ce qu'il voit :** l'ensemble du parc automobile, les catégories tarifaires, les locataires enregistrés et les contrats actifs ou clôturés.
- **Ce qu'il entend :** les retours des agents sur les véhicules en maintenance, les changements de tarifs et le besoin de suivre l'activité globale.
- **Ce qu'il pense :** garder un parc propre, éviter la suppression accidentelle de données encore utilisées et protéger les tarifs historiques des contrats déjà signés.
- **Ce qu'il ressent :** charge mentale si chaque mise à jour de catégorie, de prix ou de statut nécessite des vérifications manuelles dans plusieurs fichiers.
- **Ses douleurs :** suppression accidentelle d'une catégorie ou d'un véhicule lié à un contrat, absence de vue synthétique sur les véhicules disponibles/loués/en maintenance, difficulté à retrouver l'historique d'un locataire ou d'une voiture.
- **Ce qui le soulagerait :** des règles d'intégrité appliquées par la base de données (`onDelete('restrict')`), un tarif figé à la signature (`prix_jour_applique`) et un tableau de bord récapitulatif fiable.

## 4. Douleurs communes et synthèse

- Manque de fiabilité sur la disponibilité réelle d'un véhicule.
- Risque d'erreurs humaines lors du calcul de prix ou de la vérification de permis.
- Risque de perte ou d'incohérence d'historique si des enregistrements liés sont supprimés.
- Absence d'une vue unifiée reliant catégories, véhicules, locataires et contrats.

Cette carte d'empathie justifie les trois piliers du MVP : **structurer le parc**, **sécuriser le suivi des locataires** et **fiabiliser les contrats de location**. Elle alimente directement les [personas](personas.md).

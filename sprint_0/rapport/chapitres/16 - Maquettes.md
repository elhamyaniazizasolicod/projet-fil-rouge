# Maquettes

La maquette interactive du [catalogue et de la vue agence](../../docs/conception/maquettes/index.html) a été réalisée en HTML, Tailwind CSS et Alpine.js. Elle intègre des illustrations vectorielles SVG autonomes afin d'assurer un rendu net même hors ligne.

Elle met en scène les quatre tables métier à travers des données d'exemple clairement identifiées :

- une barre de recherche insensible aux accents et des filtres combinables par catégorie, carburant, boîte de vitesse et disponibilité ;
- un état vide explicite avec bouton de réinitialisation des filtres ;
- une modale de fiche détaillée intégrant un estimateur dynamique du coût de location selon les dates choisies (avec alerte si la date de fin précède la date de début) ;
- une section de synthèse présentant des compteurs d'exemple pour `categorie_vehicule`, `vehicule`, `locataire` et `contrat_location`, ainsi qu'un tableau illustratif des derniers contrats.

La charte visuelle et les tokens de style sont documentés dans l'[UI kit](../../docs/conception/ui-kit.md). Cette maquette sert de référence graphique pour les futures vues Blade de l'application.

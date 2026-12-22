# UI Kit — Service de Location de Voitures

Ce kit définit la direction visuelle de la maquette interactive (`docs/conception/maquettes/index.html`) et sert de guide pour les futures vues Blade de `src/` (Tailwind CSS, Preline UI, Alpine.js).

## 1. Principes

- **Clarté opérationnelle et lisibilité automobile :** lecture directe de haut en bas (en-tête fixe, hero avec barre de recherche, pastilles de catégories, grille du parc, aperçu gestion locataires/contrats, étapes du processus de location, pied de page).
- **Contenu illustratif transparent :** la maquette présente des exemples de catégories, de véhicules, de tarifs en dirhams (MAD), de locataires et de contrats afin d'illustrer les interactions ; aucune donnée n'est connectée à une base réelle.
- **Autonomie complète hors ligne :** les illustrations de véhicules de la maquette sont des visuels SVG intégrés (silhouettes de véhicules propres et cohérentes), garantissant un rendu net sans lien image cassé.

## 2. Tokens du design

- **Couleurs principales :**
  - Primaire bleu nuit automobile : `#0F2942` (en-tête hero, titres forts, contrastes).
  - Accent bleu dynamique : `#1D4ED8` (actions principales, liens, focus).
  - Accent ambre/cuivre : `#D97706` (mise en avant tarifaire, statut `en_attente`, badge vedette).
  - Statut disponible : `#059669` (vert émeraude).
  - Statut loué / alerte : `#DC2626` / `#B91C1C` (rouge contrôlé) ou `#475569` (gris maintenance).
  - Surfaces claires : `#F8FAFC` (fond de page), `#FFFFFF` (cartes), `#E2E8F0` (bordures).
- **Typographie :**
  - Titres : `Space Grotesk` (avec repli système sans-serif).
  - Texte courant et formulaires : `DM Sans` (avec repli système sans-serif).
  - Chiffres et immatriculations : `JetBrains Mono` / monospace tabulaire.
- **Rayons et ombres :** cartes `rounded-2xl`, boutons/champs `rounded-xl`, badges `rounded-full`, ombre douce au survol (`card-lift` 200 ms).

## 3. Composants

- **En-tête collant :** logo géométrique **AutoLoc** (SVG), navigation (`Accueil`, `Catégories`, `Véhicules`, `Comment ça marche`, `Espace gestion`), bouton menu mobile (`aria-expanded`).
- **Hero avec recherche :** titre fort, sous-titre clair, barre de recherche combinée (mot-clé, catégorie, carburant, boîte de vitesse).
- **Pastilles de catégories rapides :** Toutes, Économique, Citadine, Berline, SUV, Utilitaire — synchronisées avec le sélecteur de catégorie.
- **Cartes véhicules :** illustration SVG adaptée à la catégorie, badge de statut (`Disponible`, `Loué`, `En maintenance`), marque/modèle, année, caractéristiques (carburant, boîte, places), tarif journalier en MAD/jour, bouton « Voir la fiche & estimer ».
- **Modale de fiche & estimateur :** caractéristiques détaillées, immatriculation d'exemple, sélecteur de dates (`date_debut` / `date_fin_prevue`), calcul dynamique en Alpine.js du nombre de jours et du montant estimé (en rappelant que le vrai calcul est fait côté serveur).
- **Section processus en 3 étapes :** 1. Choisir un véhicule, 2. Enregistrer le locataire, 3. Émettre & suivre le contrat.
- **Aperçu des 4 tables métier :** cartes synthétiques montrant les indicateurs clés d'exemple (Catégories, Véhicules, Locataires, Contrats).
- **Pied de page :** rappel du projet fil rouge, liens de navigation, notice « Maquette Sprint 0 ».

## 4. Interactions Alpine.js de la maquette

- Recherche en temps réel par marque, modèle ou catégorie (insensible aux accents).
- Filtres combinables (ET logique) : catégorie, carburant, boîte de vitesse, disponibilité uniquement.
- Compteur de résultats mis à jour instantanément.
- État vide explicite avec bouton « Réinitialiser les filtres ».
- Modale de fiche véhicule avec estimateur de coût selon les dates choisies (avertissement si `date_fin_prevue < date_debut`).
- Menu mobile accessible (`aria-expanded`, fermeture au clic sur un lien).
- Fermeture de modale par bouton, fond ou touche `Échap`.

## 5. Responsive et accessibilité

- Grille véhicules : 1 colonne mobile, 2 colonnes tablette (`md`), 3 colonnes bureau (`lg`).
- Navigation bureau remplacée par le panneau mobile sous `lg`.
- Focus visibles sur tous les contrôles, attributs `aria-label` et `role="dialog"` sur la modale, contrastes élevés.

## 6. Correspondance avec Laravel (`src/`)

- Dans les vues Blade de `src/`, les tokens ci-dessus seront déclarés dans `@theme` de Tailwind v4 (`resources/css/app.css`), Alpine.js et Preline UI seront installés via npm, et les formulaires/tables métier (catégories, véhicules, locataires, contrats) réutiliseront exactement ces composants.

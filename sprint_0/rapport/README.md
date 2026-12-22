# Dossier du Rapport de Projet (`rapport/`)

Ce dossier héberge le rapport technique et académique du projet fil rouge **Service de Location de Voitures (AutoLoc)**, couvrant les six sprints du backlog (fondations, catégories et parc automobile, catalogue public, locataires, contrats de location et retours, tableau de bord/API/tests). Son organisation suit exactement la structure modulaire de `sprint-0/rapport/` : des chapitres indépendants compilés en un fichier unique `rapport.md` grâce à `concat-chapitres.js`.

## 1. Organisation modulaire

Le rapport est découpé en 19 chapitres dans le sous-dossier `chapitres/`, dans l'ordre du `skeleton.md` :

1. Remerciements, table des matières, introduction et contexte du projet.
2. Cahier des charges, méthodologie de travail et méthode Scrum.
3. Design thinking, planification, carte d'empathie, définition du problème et idéation.
4. Diagramme de cas d'utilisation, conception, diagramme de classes, maquettes, réalisation, interfaces et conclusion.

Les visuels (design thinking, Scrum, 2TUP) et la source Mermaid du diagramme de classes des **4 tables métier** se trouvent dans `assets/`. Les documents thématiques détaillés figurent dans les sous-dossiers de `rapport/` et sont liés depuis les chapitres.

## 2. Compilation automatique

- Script : `concat-chapitres.js`
- Commande directe : `node concat-chapitres.js`
- Ou via npm : `npm run build`

## 3. Guide de rédaction

- Rédiger ou modifier les chapitres dans `chapitres/`.
- Chaque chapitre commence par son titre de niveau 1 (`# ...`).
- Écrire les liens relatifs depuis `chapitres/` (`../../` vise `sprint_0/`, `../` vise `rapport/`). Le script réécrit automatiquement ces préfixes dans `rapport.md`.
- Respecter les règles générales du modèle : zéro tableau Markdown dans les chapitres, liens relatifs valides et français professionnel.

# Sous-dossier des Chapitres (`rapport/chapitres/`)

Ce sous-dossier contient les 19 chapitres unitaires composant le rapport du projet **Service de Location de Voitures (AutoLoc)**, dans l'ordre du `skeleton.md`.

## 1. Rôle

- Découper le rapport en modules indépendants et clairs.
- Permettre la mise à jour incrémentale au fil des sprints.
- Compiler automatiquement le fichier consolidé `rapport/rapport.md` via `node ../concat-chapitres.js`.

## 2. Règles de nommage et liens

- Préfixe numérique ordonné (`1 - ...` à `19 - ...`).
- Chaque fichier débute par un titre de niveau 1 (`# ...`).
- Liens relatifs écrits depuis `chapitres/` (`../../` vise `sprint_0/`, `../` vise `rapport/`).
- Zéro tableau Markdown dans les chapitres unitaires.

# Rétrospective — Sprint 0 Service de Location de Voitures

- Date : 21/12/2026
- Mode : préparation du Sprint 0 en autonomie assistée par IA, suivant les étapes du modèle `sprint-0/`.
- Participants : auteur du projet ([Nom et prénom à compléter]) et assistant IA exécutant.
- Base factuelle : artefacts effectivement produits et vérifiés dans `sprint_0/`.

## 1. Ce qui a bien fonctionné

- La structure de référence (`sprint-0/`) a permis de couvrir méthodiquement toutes les étapes : cadrage, vision, backlog, empathie, personas, user flow, UI kit, maquette, présentations et rapport modulaire.
- Le périmètre métier est resté clair et ciblé sur les **4 tables demandées** (`categorie_vehicule`, `vehicule`, `locataire`, `contrat_location`), sans ajouter d'entités superflues.
- Les règles critiques (anti-chevauchement, validité du permis, calcul serveur du montant total, `onDelete('restrict')`, kilométrage retour) ont été identifiées dès le cadrage afin d'orienter les futurs tests TDD.
- La maquette HTML utilise des illustrations SVG autonomes hors ligne, ce qui évite tout lien externe cassé.

## 2. Difficultés et limites identifiées

- Aucun entretien terrain n'a encore été réalisé : l'empathie et les personas restent des hypothèses à valider avant les développements des sprints métier.
- Le code applicatif (`src/`), les bases MySQL et la suite PHPUnit/Pest ne sont pas encore initialisés : les fondations US-01 à US-05 restent devant nous.
- Les métadonnées personnelles (auteur, encadrant, dépôt) restent à renseigner par l'auteur.
- Les captures d'écran PNG de la maquette et les exports PDF Marp n'ont pas encore été générés.

## 3. Apprentissages

- Définir dès le Sprint 0 les contraintes d'intégrité (`unique`, `restrict`, règles temporelles et financières) réduit considérablement les risques de bugs lors des migrations et du développement des contrôleurs/services.
- Garder une séparation honnête entre ce qui est conçu (maquette, diagrammes, backlog) et ce qui est codé/testé garantit un rapport crédible et défendable devant un jury.
- Compiler automatiquement les chapitres Markdown via `concat-chapitres.js` facilite la maintenance du rapport final.

## 4. Actions d'amélioration

- **Action 1 :** compléter les informations personnelles (`Auteur`, `Encadrant`, `Dépôt GitHub`) dans `sprint_0/README.md`, les chapitres et les supports Marp. Responsable : auteur du projet. Critère mesurable : aucune mention `[à compléter]` restante.
- **Action 2 :** mener au moins 2 entretiens (un gérant/agent d'agence et un client locataire) pour enrichir `docs/analyse/empathie.md` et `docs/analyse/personas.md`. Responsable : auteur du projet. Critère mesurable : besoins datés et reliés aux User Stories.
- **Action 3 :** initialiser `sprint_0/src/` (US-01 à US-05) en TDD : Laravel, bases `location_voitures` / `location_voitures_test`, migrations des 4 tables, authentification/rôles et layout Blade. Responsable : auteur du projet. Critère mesurable : `php artisan migrate` crée les 4 tables et `php artisan test` est au vert.
- **Action 4 :** relire le dépôt avant tout commit afin de vérifier qu'aucun fichier `.env` ou secret n'est ajouté à Git. Critère mesurable : `git status` propre de tout secret.

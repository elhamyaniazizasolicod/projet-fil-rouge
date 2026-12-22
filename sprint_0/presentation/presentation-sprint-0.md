---
marp: true
theme: default
size: 16:9
paginate: true
style: |
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap');
  :root { --ink: #0f2942; --blue: #1d4ed8; --amber: #d97706; --emerald: #059669; --paper: #f8fafc; --muted: #64748b; }
  section { font-family: 'DM Sans', Arial, sans-serif; color: var(--ink); background: var(--paper); padding: 54px 70px 50px; font-size: 24px; line-height: 1.35; }
  h1, h2, h3 { font-family: 'Space Grotesk', Arial, sans-serif; color: var(--ink); }
  h1 { font-size: 52px; letter-spacing: -1.5px; margin: 0 0 12px; }
  h2 { font-size: 36px; letter-spacing: -1px; margin: 0 0 24px; }
  h3 { font-size: 23px; margin: 0 0 9px; color: var(--blue); }
  h2::after { content: ''; display: block; width: 56px; height: 5px; margin-top: 10px; background: var(--amber); border-radius: 4px; }
  p, li { font-size: 22px; }
  ul { padding-left: 1.15em; }
  li { margin: 8px 0; }
  strong { color: var(--blue); }
  table { width: 100%; border-collapse: separate; border-spacing: 0; overflow: hidden; border-radius: 12px; font-size: 19px; }
  th { background: var(--ink); color: white; padding: 12px 16px; text-align: left; }
  td { padding: 12px 16px; background: white; border-bottom: 2px solid var(--paper); }
  tr:last-child td { border-bottom: 0; }
  section::after { color: var(--blue); font-weight: 700; }
  section.title { color: white; background: linear-gradient(125deg, #0b1f33 0%, #0f2942 52%, #1d4ed8 100%); }
  section.title h1, section.title h2, section.title strong { color: white; }
  section.title h2::after { background: var(--amber); }
  section.title::before { content: ''; position: absolute; width: 520px; height: 520px; border: 70px solid rgba(217,119,6,.22); border-radius: 50%; right: -210px; top: -260px; }
  section.title::after { color: white; }
  section.dark { color: #eef7ff; background: #0f2942; }
  section.dark h1, section.dark h2, section.dark h3, section.dark strong { color: white; }
  section.dark h2::after { background: var(--amber); }
  section.dark::after { color: var(--amber); }
  .logos { position: absolute; top: 44px; right: 65px; display: flex; gap: 18px; align-items: center; }
  .logos img { height: 46px; max-width: 130px; object-fit: contain; }
---

<!-- _class: title -->

<div class="logos">
  <img src="images/ofppt-logo.png" alt="Logo OFPPT">
  <img src="images/solicode-logo.png" alt="Logo SoliCode">
</div>

# Bilan du Sprint 0
## Service de Location de Voitures

**Cadrer le parc, les locataires et les contrats avant de coder**

[Nom et prénom à compléter] · 21 décembre 2026

Encadrant : **[À compléter]**

---

## Plan de la présentation

1. Vision du projet et objectifs du Sprint 0
2. Modèle de données des 4 tables métier
3. Cadrage, backlog Scrum et conception UX
4. État réel, limites et prochaines étapes

---

## Le projet en bref

- **Service de Location de Voitures (AutoLoc)** centralise la gestion d'une agence.
- **Parc automobile** organisé par catégories de véhicules et statuts de disponibilité.
- **Locataires** enregistrés avec pièce d'identité, permis et date d'expiration.
- **Contrats de location** créés sans chevauchement, montant calculé côté serveur et suivi des retours.

---

## Objectif du Sprint 0

- Clarifier le problème, le périmètre MVP et les règles métier.
- Modéliser les **4 tables principales** et leurs contraintes d'intégrité.
- Rédiger le Product Backlog, le parcours utilisateur, l'UI kit et la maquette HTML interactive.
- Préparer le rapport modulaire (19 chapitres) et le bilan honnête.

**Backlog Sprint 0 : 5 User Stories · 18 points**

---

## Les 4 tables métier

| Table | Rôle | Contraintes clés |
|---|---|---|
| `categorie_vehicule` | Familles de véhicules | Nom unique, suppression bloquée si véhicules liés |
| `vehicule` | Fiches du parc | Immatriculation unique, `prix_jour > 0`, statut |
| `locataire` | Clients & permis | Email, CIN/passeport et permis uniques |
| `contrat_location` | Contrats & retours | Pas de chevauchement, calcul serveur du total |

*L'authentification `admin` / `agent` repose sur la table standard `users` de Laravel.*

---

## Périmètre du MVP

### Inclus

- Catalogue public des véhicules actifs et disponibles avec filtres.
- Gestion complète des catégories, véhicules, locataires et contrats.
- Anti-chevauchement des réservations et contrôle de validité du permis.
- Clôture avec kilométrage retour, tableau de bord et API Sanctum (Sprint 5).

### Hors périmètre initial

Paiement en ligne, facturation fiscale avancée, suivi GPS temps réel et application mobile native.

---

## Livrables de cadrage & conception

- Note de cadrage, vision produit et dossier technique (Laravel / MySQL / Tailwind / Alpine.js).
- Product Backlog Scrum : **22 User Stories · 93 points · 6 sprints**.
- Carte d'empathie et personas (hypothèses initiales à valider par entretiens réels).
- User flow, UI kit et **maquette HTML interactive** hors ligne.
- Rapport modulaire (19 chapitres) compilé en `rapport/rapport.md`.

---

## Aperçu de la maquette interactive

- **6 véhicules d'exemple** répartis sur 5 catégories (illustrations SVG intégrées).
- Recherche insensible aux accents + filtres combinables (**catégorie, carburant, boîte, disponibilité**).
- État vide explicite avec bouton « Réinitialiser les filtres ».
- Modale de fiche détaillée avec **estimateur de coût selon les dates**.
- Vue synthétique des 4 tables métier et exemples de contrats.

---

## Avancement des User Stories (Sprint 0)

| Story | Objectif | État à la revue |
|---|---|---|
| US-01 | Socle Laravel et route `/hello` | À faire |
| US-02 | Bases MySQL `location_voitures` / `_test` | À faire |
| US-03 | Migrations des 4 tables métier | À faire |
| US-04 | Authentification et rôles `admin` / `agent` | À faire |
| US-05 | Layout Blade responsive | À faire |

Les livrables de **cadrage, conception UX, maquette et rapport Sprint 0** sont prêts.

---

<!-- _class: dark -->

## Limites à garder visibles

- Le socle Laravel (`src/`) et les bases MySQL ne sont **pas encore initialisés**.
- Les besoins utilisateurs (empathie, personas) restent des hypothèses à confirmer sur le terrain.
- Les données de la maquette sont des exemples illustratifs.
- Les mentions personnelles (auteur, encadrant, dépôt) restent à compléter.

---

## Prochaines étapes

1. **US-01 & US-02** · Initialiser Laravel dans `src/` et les bases MySQL dev/test.
2. **US-03** · Créer les migrations des 4 tables avec leurs contraintes `unique` et `restrict`.
3. **US-04** · Mettre en place l'authentification et les rôles `admin` / `agent`.
4. **US-05** · Construire le layout Blade responsive.
5. Mener des entretiens réels pour confirmer les personas avant les sprints métier.

---

<!-- _class: dark -->

## Conclusion

- Le Sprint 0 pose des bases claires : **modèle 4 tables, règles métier critiques, backlog 93 pts et maquette interactive**.
- La revue prononce un **GO documentaire et conception**.
- Place désormais à l'implémentation incrémentale en **TDD** dans `src/`.

### Prêt à démarrer le socle technique et le MVP sprint par sprint.

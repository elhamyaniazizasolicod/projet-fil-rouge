---
marp: true
theme: default
size: 16:9
paginate: true
style: |
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap');
  :root { --ink: #0f2942; --blue: #1d4ed8; --amber: #d97706; --paper: #f8fafc; --muted: #64748b; }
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
  .logos { position: absolute; top: 42px; right: 65px; display: flex; gap: 18px; align-items: center; }
  .logos img { height: 48px; max-width: 130px; object-fit: contain; }
  .identity { margin-top: 28px; }
  .identity p { margin: 5px 0; font-size: 20px; }
  .agenda { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .agenda div { padding: 17px 20px; border-radius: 12px; background: white; font-size: 22px; }
  .agenda strong { margin-right: 12px; color: var(--amber); font-size: 25px; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 34px; align-items: center; }
  .two-col img { width: 100%; max-height: 390px; object-fit: contain; border-radius: 12px; }
  .uml-box { padding: 18px 22px; border-radius: 12px; background: white; border-top: 5px solid var(--blue); }
  .uml-box h3 { font-size: 20px; margin-bottom: 10px; }
---

<!-- _class: title -->

<div class="logos">
  <img src="images/ofppt-logo.png" alt="Logo OFPPT">
  <img src="images/solicode-logo.png" alt="Logo SoliCode">
</div>

# SERVICE DE LOCATION DE VOITURES
## Présentation générale du projet (AutoLoc)

**Parc automobile · Locataires · Contrats de location**

<div class="identity">
  <p><strong>Réalisée par :</strong> [Nom et prénom à compléter]</p>
  <p><strong>Encadré par :</strong> [À compléter]</p>
  <p><strong>Filière :</strong> Développement Mobile — Solicode Tanger</p>
</div>

21 décembre 2026

---

## SOMMAIRE

<div class="agenda">
  <div><strong>01</strong> INTRODUCTION</div>
  <div><strong>02</strong> MÉTHODOLOGIE DE TRAVAIL</div>
  <div><strong>03</strong> BRANCHE FONCTIONNELLE</div>
  <div><strong>04</strong> BRANCHE TECHNIQUE</div>
  <div><strong>05</strong> CONCEPTION & MODÈLE</div>
  <div><strong>06</strong> RÉALISATION & ROADMAP</div>
  <div><strong>07</strong> CONCLUSION</div>
</div>

---

## 01 · INTRODUCTION

### Le constat

La gestion manuelle (papier, tableurs dispersés) d'une agence de location favorise les doubles réservations, les erreurs de tarification et l'oubli de vérification du permis.

### La réponse

**AutoLoc** centralise le catalogue des véhicules par catégorie, les fiches des locataires et le cycle complet des contrats de location dans une plateforme web extensible vers mobile.

---

## 02 · MÉTHODOLOGIE DE TRAVAIL

### Scrum · 6 sprints incrémentaux

- Product Backlog : **22 User Stories · 93 points**.
- Priorisation **MoSCoW** : Must Have (67 pts), Should Have (23 pts), Could Have (3 pts).
- Chaque sprint s'appuie sur des tests **TDD** (Red → Green → Refactor), une revue et une rétrospective.

---

## DESIGN THINKING

<div class="two-col">
  <div>
    <img src="../rapport/assets/design_thinking.jpg" alt="Les cinq étapes du Design Thinking">
  </div>
  <div>
    <ol>
      <li><strong>Empathize</strong> · comprendre clients, agents et admin</li>
      <li><strong>Define</strong> · formuler les risques de gestion</li>
      <li><strong>Ideate</strong> · centraliser les 4 entités clés</li>
      <li><strong>Prototype</strong> · maquette HTML interactive</li>
      <li><strong>Test</strong> · vérifier techniquement puis sur le terrain</li>
    </ol>
  </div>
</div>

---

## 03 · BRANCHE FONCTIONNELLE

| Acteur | Responsabilités clés |
|---|---|
| Visiteur | Consulter les véhicules disponibles, filtrer et estimer un tarif |
| Agent de location | Gérer les locataires, vérifier les permis, créer et clôturer les contrats |
| Administrateur | Gérer catégories, véhicules, comptes, rôles et tableau de bord |

---

## Règles métier critiques

- Unicités strictes : immatriculation, email, CIN/passeport, numéro de permis, numéro de contrat.
- Aucun chevauchement de contrats actifs (`en_attente`, `en_cours`) sur un même véhicule.
- Locataire actif et permis non expiré requis à la signature.
- `prix_jour_applique` figé à la signature et `montant_total` **calculé côté serveur**.
- Clôture : `kilometrage_retour >= kilometrage_depart` et libération du véhicule (`disponible`).

---

## 04 · BRANCHE TECHNIQUE

### Architecture cible

```text
Navigateur : Blade + Tailwind / Preline + Alpine.js
                         ↓
              Routes et contrôleurs Laravel
                         ↓
          Form Requests · Services · Policies
                         ↓
                 Modèles Eloquent
                         ↓
                       MySQL
```

API Laravel Sanctum prévue au Sprint 5 pour un futur client mobile (NativePHP ou Kotlin).

---

## 05 · CONCEPTION · MODÈLE DES 4 TABLES

<div class="two-col">
  <div class="uml-box">
    <h3>Relations principales</h3>
    <ul>
      <li><code>CategorieVehicule</code> <strong>1 → *</strong> <code>Vehicule</code></li>
      <li><code>Locataire</code> <strong>1 → *</strong> <code>ContratLocation</code></li>
      <li><code>Vehicule</code> <strong>1 → *</strong> <code>ContratLocation</code></li>
    </ul>
  </div>
  <div class="uml-box">
    <h3>Intégrité référentielle</h3>
    <ul>
      <li><code>onDelete('restrict')</code> sur les 3 relations clés.</li>
      <li>Impossible de supprimer une catégorie ayant des véhicules.</li>
      <li>Impossible de supprimer un véhicule ou locataire ayant des contrats.</li>
    </ul>
  </div>
</div>

---

## 06 · RÉALISATION & ROADMAP

| Sprint | Contenu | Points | État |
|---|---|---:|---|
| Sprint 0 | Fondations documentaires, maquette, socle Laravel/migrations/auth/layout | 18 | Docs & maquette prêts / code à faire |
| Sprint 1 | Catégories & gestion du parc automobile | 16 | Planifié |
| Sprint 2 | Catalogue public & filtres | 11 | Planifié |
| Sprint 3 | Gestion des locataires & permis | 11 | Planifié |
| Sprint 4 | Contrats, anti-chevauchement & clôture | 19 | Planifié |
| Sprint 5 | Dashboard, API Sanctum & tests | 18 | Planifié |

---

<!-- _class: dark -->

## 07 · CONCLUSION

- Une architecture propre et réaliste centrée sur **4 tables métier solides**.
- Un cadrage complet, une maquette interactive et un backlog structuré de **22 User Stories (93 points)**.
- Prochaine étape : initialiser le socle Laravel (`src/`) et développer chaque fonctionnalité en **TDD**.

### Merci pour votre attention.

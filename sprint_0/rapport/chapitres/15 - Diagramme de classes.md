# Diagramme de classes

```mermaid
classDiagram
    CategorieVehicule "1" --> "*" Vehicule : classe
    Locataire "1" --> "*" ContratLocation : signe
    Vehicule "1" --> "*" ContratLocation : fait l objet de
```

*Figure : relations entre les quatre classes métier principales (source complète avec attributs : [diagramme-de-classes.mmd](../assets/diagramme-de-classes.mmd)).*

Ces relations sont traduites en base MySQL par des clés étrangères avec contrainte `onDelete('restrict')` afin d'empêcher la suppression d'une catégorie contenant des véhicules, d'un véhicule ou d'un locataire référencé par un contrat. Des contraintes d'unicité protègent le nom de catégorie, l'immatriculation, l'email, le CIN ou passeport, le numéro de permis et le numéro de contrat. Enfin, le tarif journalier appliqué est figé à la signature (`prix_jour_applique`) et le montant total est calculé côté serveur.

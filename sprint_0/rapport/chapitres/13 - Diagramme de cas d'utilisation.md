# Diagramme de cas d'utilisation

```mermaid
flowchart LR
    Visiteur[Visiteur]
    Agent[Agent de location]
    Admin[Administrateur]

    UC1[Consulter les véhicules disponibles]
    UC2[Rechercher et filtrer le catalogue]
    UC3[Consulter la fiche et estimer le coût]
    UC4[Gérer les locataires et vérifier le permis]
    UC5[Créer un contrat de location]
    UC6[Clôturer ou annuler un contrat]
    UC7[Gérer les catégories de véhicules]
    UC8[Gérer le parc automobile]
    UC9[Consulter le tableau de bord et les comptes]

    Visiteur --> UC1
    Visiteur --> UC2
    Visiteur --> UC3
    Agent --> UC1
    Agent --> UC2
    Agent --> UC4
    Agent --> UC5
    Agent --> UC6
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
```

*Figure : diagramme de cas d'utilisation du Service de Location de Voitures.*

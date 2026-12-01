# Carte Volets

Une carte Home Assistant permettant de centraliser et piloter tous vos volets roulants directement depuis Lovelace.

Les volets sont automatiquement regroupés par pièce afin d'offrir une vue claire et rapide de toute l'habitation.

---

## Fonctionnalités

### Gestion automatique des volets

- Découverte automatique des entités `cover.*`
- Regroupement par zone Home Assistant
- Affichage du nom personnalisé des équipements
- Prise en charge des volets roulants, stores et protections solaires compatibles Home Assistant

### Commandes individuelles

Pour chaque volet :

- Ouverture complète
- Arrêt du mouvement
- Fermeture complète
- Position actuelle affichée en pourcentage
- Curseur de position
- Mise à jour en temps réel de l'état

### Commandes globales

Depuis l'en-tête de la carte :

- Ouvrir tous les volets
- Arrêter tous les volets
- Fermer tous les volets

### Affichage

Deux modes d'affichage :

- Liste
- Boutons

### Personnalisation

- Icônes dynamiques selon l'état du volet
- Affichage sélectif des pièces
- Exclusion de certains volets
- Support multilingue
- Titre personnalisable

---

## Compatibilité

Compatible avec :

- Volets roulants
- Stores bannes
- Stores intérieurs
- BSO (Brise-Soleil Orientables)
- Tout équipement utilisant le domaine `cover` dans Home Assistant

---

## Installation

### Installation via HACS

1. Ouvrir HACS
2. Rechercher :

   ```
   Carte Volets
   ```

3. Installer la carte
4. Recharger Home Assistant

---

### Installation manuelle

Copier le fichier :

```
volets-card.js
```

dans :

```
config/www/
```

Puis ajouter la ressource :

```yaml
url: /local/volets-card.js
type: module
```

Redémarrer Home Assistant ou recharger les ressources Lovelace.

---

## Utilisation minimale

```yaml
type: custom:volets-card
```

---

## Exemple simple

```yaml
type: custom:volets-card
title: Volets
```

---

## Exemple avancé

```yaml
type: custom:volets-card

title: Volets RDC

areas:
  - salon
  - cuisine
  - salle_a_manger

show_header: true
layout: list
show_position: true
show_global_controls: true

exclude:
  - cover.volet_cellier
  - cover.volet_garage
```

---

## Exemple mode boutons

```yaml
type: custom:volets-card

title: Volets

layout: buttons

show_position: true
show_global_controls: true
```

---

## Configuration

| Option | Type | Défaut | Description |
|----------|----------|----------|----------|
| title | string | Volets | Titre de la carte |
| icon | string | mdi:window-shutter | Icône principale |
| areas | list | toutes | Zones à afficher |
| exclude | list | aucune | Volets à exclure |
| layout | string | list | list ou buttons |
| show_header | boolean | true | Affiche l'en-tête |
| show_position | boolean | true | Affiche le pourcentage d'ouverture |
| show_global_controls | boolean | true | Affiche les commandes globales |
| language | string | auto | Langue de la carte |

---

## États des volets

| État | Icône |
|--------|--------|
| Ouvert | mdi:window-shutter-open |
| Fermé | mdi:window-shutter |
| En ouverture | mdi:arrow-up-bold |
| En fermeture | mdi:arrow-down-bold |
| Arrêté | mdi:pause |

---

## Services Home Assistant utilisés

### Ouvrir

```yaml
service: cover.open_cover
```

### Fermer

```yaml
service: cover.close_cover
```

### Arrêter

```yaml
service: cover.stop_cover
```

### Positionner

```yaml
service: cover.set_cover_position
```

Exemple :

```yaml
service: cover.set_cover_position

target:
  entity_id: cover.volet_salon

data:
  position: 50
```

---

## Interface

Pour chaque volet, la carte affiche :

- Nom du volet
- Icône d'état
- Pourcentage d'ouverture
- Bouton Ouvrir
- Bouton Stop
- Bouton Fermer
- Curseur de position

---

## Langues supportées

Actuellement :

- Français
- Anglais
- Polonais

---

## Roadmap

Fonctionnalités envisagées :

- Gestion des groupes de volets
- Favoris
- Mode compact
- Gestion des BSO avec orientation des lames
- Scénarios de volets
- Statistiques d'utilisation
- Gestion des temporisations

---

## Support

Pour toute demande d'amélioration ou signalement de bug, ouvrir une issue sur le dépôt GitHub du projet.

---

## Remerciements

Projet inspiré de la carte Lumières de Marlboro62 et adapté pour le pilotage des volets roulants sous Home Assistant.
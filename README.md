<p>
  ☕ <strong>Si cette carte vous est utile, vous pouvez soutenir le projet :</strong>
</p>

<div style="white-space: nowrap; line-height: 0;">
  <a
    href="https://buymeacoffee.com/guelfes"
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-block; text-decoration: none; vertical-align: middle;"
  ><img
    src="https://img.buymeacoffee.com/button-api/?text=Offrir%20un%20caf%C3%A9&emoji=%E2%98%95&slug=guelfes&button_colour=FF5F5F&font_colour=ffffff&font_family=Cookie&outline_colour=000000&coffee_colour=FFDD00"
    alt="Offrir un café sur Buy Me a Coffee"
    height="45"
    style="display: block; border: 0;"
  ></a>&nbsp;&nbsp;<a
    href="https://ko-fi.com/Z3O72BK5TE"
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-block; text-decoration: none; vertical-align: middle;"
  ><img
    src="https://storage.ko-fi.com/cdn/kofi6.png?v=6"
    alt="Soutenir le projet sur Ko-fi"
    height="45"
    style="display: block; border: 0;"
  ></a>
</div>

# Carte Volets

Une carte Home Assistant permettant de centraliser et piloter tous vos volets roulants directement depuis Lovelace.

Les volets sont automatiquement regroupés par pièce afin d'offrir une vue claire et rapide de toute l'habitation.

## Aperçu

### Configuration

![Configuration de la carte Volets](images/configuration.png)

### Thème Home Assistant

![Carte avec le thème Home Assistant](images/ThemeHA.png)

### Thème Bleu Nuit

![Carte en mode liste avec le thème Bleu Nuit](images/BleuNuit.png)

### Mode boutons

![Carte en mode boutons](images/boutons.png)

---
> [!CAUTION]
> ## 🔴 Projet en phase de test
>
> Cette carte est actuellement en **cours de développement et de validation**.
>
> ⚠️ Elle est considérée comme **instable** et ne doit pas être utilisée en production.
>
> Des modifications importantes peuvent encore intervenir :
> - changement du nom de la carte ;
> - évolution de la configuration ;
> - corrections de bugs ;
> - modifications du comportement et des fonctionnalités ;
> - incompatibilités temporaires lors des mises à jour.
>
> Merci de considérer ce dépôt comme une **version de test (work in progress)** jusqu'à la publication d'une première version stable.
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

order:
  - cover.volet_salon
  - cover.volet_cuisine
  - cover.volet_salle_a_manger

position_entities:
  - cover.volet_salon
  - cover.volet_cuisine

action_entities:
  - cover.volet_salle_a_manger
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
| order | list | alphabétique | Ordre personnalisé des volets |
| area_order | list | étages puis noms | Ordre personnalisé des pièces |
| position_entities | list | détection automatique | Volets qui affichent un curseur de position |
| action_entities | list | détection automatique | Volets limités aux boutons ouvrir, arrêter, fermer |
| layout | string | list | list ou buttons |
| show_header | boolean | true | Affiche l'en-tête |
| show_position | boolean | true | Affiche le pourcentage d'ouverture |
| show_global_controls | boolean | true | Affiche les commandes globales |
| theme | string | v2 | v2, auto ou ha (couleurs de Home Assistant) |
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

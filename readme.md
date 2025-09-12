# 🏊 Piscines Paris Tracker

> **Trouvez instantanément la piscine municipale la plus proche de vous à Paris**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-hugobiegas.github.io-blue?style=for-the-badge)](https://hugobiegas.github.io/PiscinesParisTracker/)
![Piscines](https://img.shields.io/badge/Piscines-43_municipales-green?style=flat-square)
![Tech](https://img.shields.io/badge/Tech-Vanilla_JS-yellow?style=flat-square)

## ✨ Fonctionnalités

- 🗺️ **Carte interactive** avec géolocalisation temps réel
- 🔍 **Recherche intelligente** avec autocomplétion d'adresses
- 📍 **Calcul automatique** des distances et temps de trajet
- 🎯 **Filtrage par proximité** (< 1km, 2km, 5km)
- 📱 **Design responsive** optimisé mobile/desktop
- 🚶‍♂️ **Estimation des temps** à pied et vélo
- 🧭 **Itinéraires intégrés** Google Maps

## 🚀 Technologies

| Frontend | Cartographie | Styling | APIs |
|----------|-------------|---------|------|
| Vanilla JavaScript | Leaflet.js | Tailwind CSS | Nominatim (OpenStreetMap) |
| HTML5 Geolocation | OpenStreetMap | CSS Animations | Google Maps |

## ⚡ Démarrage rapide

```bash
# Clone le repository
git clone https://github.com/hugobiegas/PiscinesParisTracker.git

# Ouvrir index.html dans votre navigateur
# Ou servir avec un serveur local
python -m http.server 8000
```

## 📊 Données

- **43 piscines municipales** avec coordonnées GPS vérifiées
- Informations complètes : horaires, tarifs, équipements
- Mise à jour depuis les données officielles de paris.fr

## 🔧 Architecture

```
📁 PiscinesParisTracker/
├── 📄 index.html      # Interface utilisateur
├── 🎨 styles.css      # Styles personnalisés + animations
├── ⚙️ script.js       # Logique métier & géolocalisation
└── 📊 data.js         # Base de données des piscines
```

## 🎨 Fonctionnalités avancées

- **Autocomplétion intelligente** avec stratégies de recherche multiples
- **Animations CSS** fluides et modernes
- **Marqueurs dynamiques** avec indicateur de proximité
- **Interface accessible** avec support clavier
- **Notifications en temps réel** pour les actions utilisateur

---

**[🚀 Essayez maintenant](https://hugobiegas.github.io/PiscinesParisTracker/)** • Made with ❤️ for Paris swimmers
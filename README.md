# LaGloire (`TheGlory`)

Plateforme web officielle de l'association et chaîne chrétienne **LaGloire** (**TheGlory** en version anglaise), développée avec **Symfony 7** (API REST) et **React 19 + Vite** (SPA bilingue FR/EN).

## Fonctionnalités principales

- **Interface bilingue (FR / EN)** avec `i18next` et `react-i18next` (adaptation automatique du nom de marque `LaGloire` ↔ `TheGlory` et des titres de vidéos YouTube).
- **Intégration temps réel YouTube (`@lagloirealgtv`)** :
  - Détection automatique des diffusions **EN DIRECT** (`GET /api/live/status`) affichée dans la barre de navigation.
  - Grille des **6 dernières vidéos** de la chaîne (`GET /api/youtube/videos?limit=6`) avec lecteur intégré (`youtube-nocookie.com`), traduction automatique des titres en anglais (`titleEn`) et bandeau communauté **« Nous sommes déjà + de 50 000 »**.
  - Double moteur côté backend : **YouTube Data API v3** (si `YOUTUBE_API_KEY` est configurée) et **fallback public automatique** (flux RSS XML officiel YouTube + détection live) avec mise en cache Symfony.
- **Formulaires gérés avec `react-hook-form`** :
  - **Formulaire de contact** (`ContactForm`) avec validation temps réel et composant `<FormField>` réutilisable.
  - **Demande d'adhésion** (`MembershipModal`) accessible depuis la navigation, la section Adhésion ou les cartes de profils.
  - **Page de don dédiée (`/faire-un-don`)** en chargement différé (`React.lazy`), avec choix de périodicité (ponctuel / mensuel), paliers ou montant libre, coordonnées du donateur et reçu récapitulatif.

## Prérequis

- [Docker](https://docs.docker.com/get-docker/) ≥ 24
- [Docker Compose](https://docs.docker.com/compose/) ≥ 2.20
- [Make](https://www.gnu.org/software/make/)

## Démarrage rapide

```bash
# 1. Copier les variables d'environnement
cp .env.example .env

# 2. Démarrer la stack Docker
make up

# 3. Voir toutes les commandes disponibles
make help
```

## Stack technique

| Service | Technologie | Port / Accès |
|---------|------------|------|
| **API Backend** | Symfony 7.4 / PHP 8.2 (PHP-FPM) | `http://localhost/api` (via Nginx) |
| **Frontend SPA** | React 19 / Vite 8 / CSS Modules | `http://localhost:5173` (dev) ou `http://localhost` |
| **Reverse Proxy** | Nginx 1.27 | `80` |
| **Base de données** | MySQL 8.0 | `3306` (`localhost`) |
| **Cache / Queue** | Redis 7 | `6379` (`localhost`) |
| **Mail (dev)** | Mailpit | [http://localhost:8025](http://localhost:8025) |
| **BDD GUI (dev)** | Adminer | [http://localhost:8080](http://localhost:8080) |

## Structure du projet

```text
LaGloire/
├── app/
│   ├── backend/        ← API Symfony 7 (contrôleurs, services YouTube, cache)
│   └── frontend/       ← SPA React 19 + Vite (pages, sections modulaires, i18n FR/EN)
├── docs/               ← Documentation technique détaillée
│   ├── architecture.md ← Architecture frontend & backend
│   ├── api.md          ← Spécification des endpoints API REST
│   └── setup.md        ← Guide d'installation, variables .env et déploiement
├── infra/              ← Configuration Docker, Nginx & scripts de backup MySQL
│   ├── docker-compose.yml
│   ├── docker-compose.prod.yml
│   └── docker/
└── Makefile            ← Commandes raccourcies de développement et de production
```

## Documentation détaillée

- [Guide d'installation & configuration (`docs/setup.md`)](docs/setup.md)
- [Architecture Frontend & Backend (`docs/architecture.md`)](docs/architecture.md)
- [Documentation de l'API REST (`docs/api.md`)](docs/api.md)
- [Documentation Frontend React (`app/frontend/README.md`)](app/frontend/README.md)

## Commandes utiles

```bash
make up                 # Démarrer tous les conteneurs
make down               # Arrêter tous les conteneurs
make build              # Reconstruire les images
make logs               # Suivre les logs
make restart-php        # Redémarrer PHP après modification de .env
make shell-php          # Shell dans le conteneur PHP
make shell-front        # Shell dans le conteneur frontend
make cc                 # Vider le cache Symfony
make npm-build          # Compiler le bundle de production React
```

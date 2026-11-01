# Guide d'installation et de configuration

Ce guide détaille la mise en route de l'environnement de développement et la configuration des services externes (notamment YouTube).

---

## 1. Installation initiale

1. **Cloner le dépôt et créer le fichier `.env`** :
   ```bash
   cp .env.example .env
   ```

2. **Démarrer les conteneurs Docker** :
   ```bash
   make up
   ```

3. **Installer les dépendances (si nécessaire)** :
   ```bash
   make composer-install
   make npm-install
   ```

4. **Accéder à l'application** :
   - **Frontend (Vite HMR)** : `http://localhost:5173`
   - **Application via Nginx** : `http://localhost`
   - **API Symfony** : `http://localhost/api/ping`
   - **Mailpit (emails de dev)** : `http://localhost:8025`
   - **Adminer (base MySQL)** : `http://localhost:8080`

---

## 2. Configuration YouTube (`@lagloirealgtv`)

Les variables suivantes dans `.env` pilotent la synchronisation avec la chaîne YouTube officielle :

```dotenv
# --- YouTube Data API v3 ---
YOUTUBE_API_KEY=
YOUTUBE_CHANNEL_HANDLE=lagloirealgtv
YOUTUBE_CHANNEL_ID=
```

- **Sans clé API (`YOUTUBE_API_KEY` vide)** :
  - Le backend fonctionne immédiatement grâce à son fallback public (`YoutubePublicFallback`) qui récupère les 6 dernières vidéos depuis le flux RSS officiel de YouTube et détecte les directs actifs.
- **Avec clé API (`YOUTUBE_API_KEY` renseignée)** :
  - Renseignez une clé **YouTube Data API v3** valide dans `.env` afin d'obtenir également la durée exacte et le compteur de vues de chaque vidéo.
  - Appliquez ensuite la configuration et videz le cache Symfony :
    ```bash
    make restart-php
    make cc
    ```

---

## 3. Vérification de la qualité du code

Avant chaque commit ou déploiement, vous pouvez exécuter les vérifications suivantes :

```bash
# 1. Linter React / JS (Oxlint)
docker exec laglre_frontend npx oxlint src

# 2. Build de production Frontend (Vite)
make npm-build

# 3. Vérification du conteneur d'injection de dépendances Symfony
make sf c="lint:container"
```

---

## 4. Déploiement en production

La configuration de production utilise `.env.prod` et `infra/docker-compose.prod.yml` :

```bash
# Construire et démarrer les conteneurs de production
make prod-build

# Exécuter les migrations de base de données
make prod-migrate

# Lancer une sauvegarde MySQL
make prod-backup
```

# LaGloire

Application web full-stack avec Symfony (API) et React (SPA).

## Prérequis

- [Docker](https://docs.docker.com/get-docker/) ≥ 24
- [Docker Compose](https://docs.docker.com/compose/) ≥ 2.20
- [Make](https://www.gnu.org/software/make/)

## Démarrage rapide

```bash
# 1. Copier les variables d'environnement
cp .env.example .env
# Remplir les valeurs dans .env (clés API, mots de passe, etc.)

# 2. Lancer la stack
make up

# 3. Voir toutes les commandes disponibles
make help
```

## Stack technique

| Service | Technologie | Port |
|---------|------------|------|
| API | Symfony 7 / PHP 8.2 (PHP-FPM) | via Nginx |
| Frontend | React / Vite | 5173 (dev) |
| Reverse Proxy | Nginx 1.27 | 80 |
| Base de données | MySQL 8.0 | 3306 (localhost) |
| Cache / Queue | Redis 7 | 6379 (localhost) |
| Mail (dev) | Mailpit | [localhost:8025](http://localhost:8025) |
| BDD GUI (dev) | Adminer | [localhost:8080](http://localhost:8080) |

## Structure du projet

```
LaGloire/
├── app/
│   ├── backend/        ← API Symfony
│   └── frontend/       ← SPA React + Vite
├── docs/               ← Documentation
├── infra/              ← Configuration Docker & Nginx
│   ├── docker-compose.yml
│   └── docker/
└── Makefile            ← Commandes raccourcies
```

## Commandes utiles

```bash
make up                 # Démarrer tous les conteneurs
make down               # Arrêter tous les conteneurs
make build              # Reconstruire les images
make logs               # Suivre les logs
make shell-php          # Shell dans le conteneur PHP
make shell-front        # Shell dans le conteneur frontend
make migrate            # Lancer les migrations
make sf c="cache:clear" # Commande Symfony
```

Lancer `make help` pour la liste complète.

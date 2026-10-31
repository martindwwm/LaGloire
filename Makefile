# ─── LaGloire – Makefile ──────────────────────────────────────────
# Encapsule docker compose avec --env-file pour que le .env racine
# soit toujours utilisé pour l'interpolation des variables.
# ──────────────────────────────────────────────────────────────────

COMPOSE = docker compose --env-file .env -f infra/docker-compose.yml
PHP     = docker exec laglre_php
NODE    = docker exec laglre_frontend

## ── Cycle de vie ───────────────────────────────────────────────────

.PHONY: up down restart build ps logs

up:                 ## Démarrer tous les conteneurs
	$(COMPOSE) up -d

down:               ## Arrêter et supprimer tous les conteneurs
	$(COMPOSE) down

restart:            ## Redémarrer tous les conteneurs
	$(COMPOSE) restart

build:              ## Reconstruire toutes les images
	$(COMPOSE) up -d --build

ps:                 ## Afficher le statut des conteneurs
	$(COMPOSE) ps -a

logs:               ## Suivre tous les logs (Ctrl-C pour quitter)
	$(COMPOSE) logs -f --tail=100

## ── Raccourcis par service ─────────────────────────────────────────

.PHONY: restart-php restart-front restart-nginx

restart-php:        ## Redémarrer PHP (après changement config/env)
	$(COMPOSE) up -d php

restart-front:      ## Redémarrer le frontend
	$(COMPOSE) restart frontend

restart-nginx:      ## Redémarrer nginx
	$(COMPOSE) restart nginx

## ── Backend (Symfony / PHP) ────────────────────────────────────────

.PHONY: sf cc migrate migrate-diff db-seed composer-install

sf:                 ## Lancer une commande Symfony  →  make sf c="cache:clear"
	$(PHP) php bin/console $(c)

cc:                 ## Vider le cache Symfony
	$(PHP) php bin/console cache:clear

migrate:            ## Lancer les migrations de base de données
	$(PHP) php bin/console doctrine:migrations:migrate --no-interaction

migrate-diff:       ## Générer un diff de migration
	$(PHP) php bin/console doctrine:migrations:diff

db-seed:            ## Charger les fixtures / données de test
	$(PHP) php bin/console doctrine:fixtures:load --no-interaction

composer-install:   ## Installer les dépendances PHP
	$(PHP) composer install

## ── Frontend (React / Vite) ────────────────────────────────────────

.PHONY: npm-install npm-build

npm-install:        ## Installer les dépendances JS
	$(NODE) npm install

npm-build:          ## Build de production
	$(NODE) npm run build

## ── Logs par service ───────────────────────────────────────────────

.PHONY: logs-php logs-front logs-nginx logs-db

logs-php:           ## Logs PHP
	$(COMPOSE) logs -f --tail=100 php

logs-front:         ## Logs frontend
	$(COMPOSE) logs -f --tail=100 frontend

logs-nginx:         ## Logs Nginx
	$(COMPOSE) logs -f --tail=100 nginx

logs-db:            ## Logs base de données
	$(COMPOSE) logs -f --tail=100 database

## ── Shells ─────────────────────────────────────────────────────────

.PHONY: shell-php shell-front shell-db

shell-php:          ## Ouvrir un shell bash dans le conteneur PHP
	$(PHP) bash

shell-front:        ## Ouvrir un shell dans le conteneur frontend
	$(NODE) sh

shell-db:           ## Ouvrir un prompt MySQL
	docker exec -it laglre_mysql mysql -u$$(grep MYSQL_USER .env | cut -d= -f2) -p$$(grep MYSQL_PASSWORD .env | cut -d= -f2) $$(grep MYSQL_DATABASE .env | cut -d= -f2)

## ── Production ─────────────────────────────────────────────────────

COMPOSE_PROD = docker compose --env-file .env.prod -f infra/docker-compose.prod.yml

.PHONY: prod-up prod-down prod-build prod-logs prod-ps prod-migrate prod-backup prod-backup-list

prod-up:            ## Démarrer la stack de production
	$(COMPOSE_PROD) up -d

prod-down:          ## Arrêter la stack de production
	$(COMPOSE_PROD) down

prod-build:         ## Build et démarrer la stack de production
	$(COMPOSE_PROD) up -d --build

prod-logs:          ## Suivre les logs de production
	$(COMPOSE_PROD) logs -f --tail=100

prod-ps:            ## Voir le statut des conteneurs de production
	$(COMPOSE_PROD) ps -a

prod-migrate:       ## Lancer les migrations Doctrine en production
	docker exec laglre_php php bin/console doctrine:migrations:migrate --no-interaction

prod-backup:        ## Lancer un backup MySQL maintenant
	bash infra/docker/mysql/backup.sh

prod-backup-list:   ## Lister les backups MySQL disponibles
	docker exec laglre_mysql ls -lh /backups/

## ── Aide ───────────────────────────────────────────────────────────

.DEFAULT_GOAL := help

help:               ## Afficher cette aide
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'

#!/bin/bash
set -e

echo "Frontend entrypoint..."

# Fixer les permissions du volume node_modules (en root)
chown -R node:node /app/node_modules 2>/dev/null || true

# Vérifier si le projet frontend existe
if [ ! -f "package.json" ]; then
    echo "Pas de projet frontend détecté (aucun package.json)..."
    echo "Conteneur en attente d'initialisation..."
    exec su-exec node sleep infinity
fi

# Installer les dépendances (en tant que node)
echo "Installation des dependances npm..."
su-exec node npm install

# Lancer la commande finale en tant que node
echo "Demarrage..."
exec su-exec node "$@"

#!/usr/bin/env bash
# À exécuter sur le VPS : récupère la dernière version, compile, publie.
# Le dossier servi par Nginx n'est remplacé qu'une fois la compilation réussie.
set -euo pipefail

DEPOT="${DEPOT:-/srv/glow}"
CIBLE="${CIBLE:-/var/www/glow/current}"

cd "$DEPOT"
git pull --ff-only
npm ci
npm run build

mkdir -p "$CIBLE"
rsync -a --delete dist/ "$CIBLE/"

echo "Déployé : $(git rev-parse --short HEAD) → $CIBLE"

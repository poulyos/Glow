#!/bin/sh
# Déploiement du site. À copier sur le serveur dans /opt/docker/bin/deploy-glow.sh,
# à côté des scripts des autres sites, puis à lancer :  sudo /opt/docker/bin/deploy-glow.sh
#
# Node n'est pas installé sur l'hôte, et n'a pas à l'être : la compilation se fait
# dans un conteneur jetable, qui disparaît ensuite.
set -e

SITE=/opt/docker/sites/glow/src

cd "$SITE"
git pull --ff-only --quiet

# --no-audit --no-fund : rien à publier ici, autant éviter les appels réseau inutiles.
docker run --rm \
	-v "$SITE":/app \
	-w /app \
	node:22-alpine \
	sh -c "npm ci --no-audit --no-fund && npm run build"

# nginx sert depuis le dépôt monté : il voit les nouveaux fichiers tout de suite.
# Le rechargement ne sert qu'à vider son cache de descripteurs ouverts.
docker exec glow-web nginx -s reload 2>/dev/null || true

echo "glow deployed at $(git rev-parse --short HEAD)"

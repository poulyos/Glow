# glow — site vitrine

Site statique (Astro) servant de base de référencement avant l'ouverture,
prévue en **avril 2027**. Pas de réservation, pas de paiement : uniquement de la
présentation et du contact.

## Commandes

```bash
npm install      # une fois
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # prévisualise dist/

node scripts/generer-images.mjs   # régénère le favicon et l'image de partage
```

## Où modifier le contenu

| Quoi | Où |
| --- | --- |
| Nom, accroche, adresse, contact, mentions légales | `src/data/site.ts` |
| Liste des espaces (1 espace = 1 page = 1 cible SEO) | `src/data/site.ts` |
| Quartiers et communes (1 lieu = 1 page) | `src/data/lieux.ts` |
| Textes des pages | `src/pages/*.astro` |
| Couleurs, typographies, styles communs | `src/styles/global.css` |
| Logo, images, favicon | `public/` et `public/brand/` |
| Domaine (canoniques, sitemap, Open Graph) | `astro.config.mjs` + `public/robots.txt` |
| Stratégie de mots-clés | [`docs/mots-cles.md`](docs/mots-cles.md) |

Tout ce qui reste à renseigner est marqué `À COMPLÉTER` :

```bash
grep -rn "À COMPLÉTER" src/
```

## Charte graphique

| Couleur | Hex | Usage |
| --- | --- | --- |
| Crème | `#F2F1ED` | fond général |
| Brun | `#3F1510` | texte, sections sombres |
| Jaune | `#F9F087` | aplats, accents |
| Terracotta | `#D3885E` | aplats, filets (contraste insuffisant pour du petit texte) |
| Bleu | `#9BC0C9` | aplats, accents |
| Olive | `#707000` | surtitres, couleur secondaire |

Typographies : **Poppins** (titres et texte courant) et **DM Mono** (surtitres,
baseline, étiquettes) — équivalent web d'Andale Mono, qui n'est pas licenciable
pour le web. Les deux polices sont auto-hébergées via `@fontsource`, en sous-jeu
latin uniquement : aucun appel à Google au chargement (performance + RGPD).

Le logotype est vectoriel : les contours du mot ont été extraits de la police
**Montella Cracken** embarquée dans le PDF de la charte, en conservant
l'interlettrage d'origine. Il vit dans `src/assets/logo-glow.svg` (copie
téléchargeable dans `public/brand/`) et est inséré dans la page par
`Logotype.astro`, ce qui lui fait prendre la couleur du texte : brun sur le
crème, crème sur le pied de page. Pour le remplacer, écraser le fichier de
`src/assets/`.

Le favicon et l'image de partage sont **dérivés de ce même tracé** par
`scripts/generer-images.mjs`. Ne pas les retoucher à la main : modifier le logo
ou la date d'ouverture, puis relancer le script.

## Pages

50 pages indexables.

| URL | Nombre | Contenu |
| --- | --- | --- |
| `/` | 1 | hero, manifeste, les espaces, le lieu, contact |
| `/espaces/<slug>` | 3 | une page par espace, depuis `espaces` dans `src/data/site.ts` |
| `/quartiers` | 1 | sommaire des quartiers de Bordeaux |
| `/quartiers/<slug>` | 17 | une page par quartier, depuis `src/data/lieux.ts` |
| `/villes` | 1 | sommaire des communes de la métropole |
| `/villes/<slug>` | 27 | une page par commune, depuis `src/data/lieux.ts` |
| `/mentions-legales` | 1 | page légale, en `noindex` et hors sitemap |
| `/404` | 1 | page d'erreur, en `noindex` |

La navigation principale pointe vers les ancres de l'accueil (`/#spaces`,
`/#place`, `/#contact`). Les pages d'espace et de lieu sont les cibles de
référencement ; les deux sommaires sont liés depuis le pied de page, ce qui rend
les 44 pages de lieu accessibles depuis n'importe quelle page.

### Les pages de lieu

Trois règles, rappelées en tête de `src/data/lieux.ts`, qui décident de la
réussite ou de l'échec de toute la démarche :

1. **glow est à Bordeaux, et nulle part ailleurs.** Ces pages s'adressent aux
   gens qui viennent de ces endroits ; chacune le dit explicitement dans un
   encadré jaune. Écrire « depuis Mérignac », jamais « glow Mérignac ».
2. **Chaque texte doit être vrai de ce lieu-là et d'aucun autre.** Une page dont
   on pourrait remplacer le nom par celui de la commune voisine sans que rien ne
   cloche est une page satellite : Google les détecte et elles pénalisent le
   site entier. Dans le doute, retirer la page plutôt que la publier.
3. **Aucune affirmation invérifiable.** Pas de ligne de tram, pas de temps de
   trajet, pas de distance chiffrée tant que l'adresse exacte n'est pas connue.

### Le filigrane « Coming soon »

Les visuels des espaces sont des images d'intention, pas des photos du lieu : le
composant `Filigrane.astro` le signale. Le mot est écrit par CSS
(`content: var(--mot)`) et non dans le HTML — sinon il apparaîtrait plusieurs
dizaines de fois dans le texte de chaque page, ce qui brouillerait le
référencement. Dès qu'une vraie photo remplace l'image, retirer `<Filigrane />`
de `CarteEspace.astro` et de `src/pages/espaces/[slug].astro`.

## Déploiement (VPS IONOS)

Le site est 100 % statique : il suffit de servir `dist/`. Adresse officielle
prévue : **https://glowbordeaux.fr** — `www` et le `.com` y seront redirigés
en 301.

Le serveur tourne **entièrement en Docker** : un conteneur Caddy fait le reverse
proxy et le HTTPS pour tous les sites de la machine, devant un conteneur nginx
par site. Glow suit la convention déjà en place pour les autres sites.

| Sur le serveur | Vient de |
| --- | --- |
| `/opt/docker/sites/glow/src` | clone de ce dépôt |
| `/opt/docker/sites/glow/docker-compose.yml` | `deploy/docker-compose.yml` |
| `/opt/docker/caddy/sites/glow.caddy` | `deploy/glow.caddy` |
| `/opt/docker/bin/deploy-glow.sh` | `deploy/deploy-glow.sh` |

`deploy/nginx.conf` n'est pas copié : il est monté directement depuis le clone,
donc versionné avec le reste.

Mise en place, une fois :

```bash
sudo mkdir -p /opt/docker/sites/glow
sudo git clone https://github.com/poulyos/Glow.git /opt/docker/sites/glow/src
sudo cp /opt/docker/sites/glow/src/deploy/docker-compose.yml /opt/docker/sites/glow/
sudo cp /opt/docker/sites/glow/src/deploy/deploy-glow.sh /opt/docker/bin/
sudo chmod +x /opt/docker/bin/deploy-glow.sh
sudo /opt/docker/bin/deploy-glow.sh          # compile dans un conteneur jetable
sudo docker compose -f /opt/docker/sites/glow/docker-compose.yml up -d
```

Node n'est pas installé sur l'hôte et n'a pas à l'être : `deploy-glow.sh`
compile dans un conteneur `node:22-alpine` jetable.

### Déploiement automatique

Un push sur `master` met le site à jour tout seul, via
`.github/workflows/deploy.yml`. Le workflow compile d'abord le site chez GitHub :
si le build casse, il s'arrête là et le serveur garde la version précédente.
S'il passe, il se connecte en SSH, et c'est tout — la clé n'a pas le droit de
choisir ce qu'elle exécute.

Côté serveur, cette clé est enfermée dans une commande forcée, dans
`/home/ehrha/.ssh/authorized_keys` :

```
restrict,command="sudo -n /opt/docker/bin/deploy-glow.sh" ssh-ed25519 AAAA… github-actions-glow
```

`restrict` coupe les redirections de ports, l'agent et le pty ; `command=`
remplace toute commande demandée par le script de déploiement. Le `sudo` est
nécessaire parce que la compilation passe par Docker, et que `ehrha` n'est pas
dans le groupe `docker` — volontairement. Il est autorisé sans mot de passe pour
ce seul script, par `/etc/sudoers.d/deploy-glow` :

```
ehrha ALL=(root) NOPASSWD: /opt/docker/bin/deploy-glow.sh
```

Trois secrets à renseigner dans *Settings → Secrets and variables → Actions* du
dépôt : `DEPLOY_SSH_KEY` (la clé privée, en entier), `DEPLOY_HOST` (l'IP du VPS)
et `DEPLOY_USER` (`ehrha`). L'empreinte du serveur est écrite en clair dans le
workflow, pas récupérée à la volée : sans ça le déploiement accepterait
n'importe quel serveur se présentant à cette adresse.

Et à la main, si besoin :

```bash
sudo /opt/docker/bin/deploy-glow.sh
```

### Exposer le site

Tant que le domaine ne résout pas, le bloc Caddy reste inactif sous le nom
`glow.caddy.disabled` : le Caddyfile n'importe que les `*.caddy`. Activé trop
tôt, Caddy réclamerait un certificat pour un domaine que Let's Encrypt ne peut
pas joindre, échouerait en boucle, et finirait limité par leur quota d'erreurs.

Une fois le `client hold` levé et l'enregistrement `A` pointé sur l'IP du VPS :

```bash
sudo mv /opt/docker/caddy/sites/glow.caddy.disabled \
        /opt/docker/caddy/sites/glow.caddy
sudo docker exec caddy caddy reload --config /etc/caddy/Caddyfile
```

Caddy obtient le certificat tout seul, pour les quatre domaines. Pas de certbot.

### DNS

Les deux domaines sont chez **OVH**, délégués à `dns109.ovh.net` et
`ns109.ovh.net` : la zone qui compte est celle de l'espace client OVH, pas celle
d'IONOS, même si le serveur est chez IONOS.

Faire pointer l'enregistrement `A` de `@` et de `www`, pour le `.fr` comme pour
le `.com`, vers l'IP du VPS. Un service Zimbra est actif sur le compte et un
MX Plan existe sur les deux domaines : **ne pas toucher aux enregistrements `MX`
ni au `TXT` SPF**, les déplacer couperait les e-mails.

Le compte porte aussi un hébergement web OVH, `glowbok.cluster129.hosting.ovh.net`.
Repointer le `A` vers le VPS le sort du circuit : c'est voulu, mais autant le
savoir avant de se demander où est passé ce qu'il servait.

## À faire avant la mise en ligne

Bloquant, parce que sans ça le site n'a pas d'adresse :

- [ ] **Faire lever le `client hold` sur `glowbordeaux.fr` et
      `glowbordeaux.com`.** Les deux domaines sont achetés chez OVH depuis le
      5 mai 2026 et payés jusqu'au 5 mai 2027, avec `dns109.ovh.net` et
      `ns109.ovh.net` comme serveurs de noms. Mais le 19 juin 2026 le registrar
      a posé un `client hold`, qui les retire de la zone DNS : au 9 décembre
      2026 ils ne résolvent pas du tout, pas même les `NS` à l'AFNIC. La cause
      habituelle est la non-validation des coordonnées du propriétaire, exigée
      sous quinze jours ; elle se lit sur la fiche du domaine dans l'espace
      client. Tant que ce statut tient, aucun enregistrement DNS n'a d'effet et
      le site ne peut pas être mis en ligne.
- [ ] Une fois le domaine résolu : `A` de `@` et de `www` → IP du VPS, dans la
      zone DNS d'OVH (voir plus bas, il y a une messagerie à ne pas casser)

Avant que le déploiement automatique ne fonctionne :

- [ ] Coller les trois secrets `DEPLOY_SSH_KEY`, `DEPLOY_HOST` et `DEPLOY_USER`
      dans *Settings → Secrets and variables → Actions* du dépôt

Bloquant, parce que la loi l'exige :

- [ ] Raison sociale, forme juridique, SIRET, directeur de la publication
      (`src/data/site.ts`, section `legal`) — sans quoi `/mentions-legales`
      affiche « À COMPLÉTER » à l'écran
- [ ] Confirmer l'entité IONOS exacte sur la facture (IONOS SARL ou IONOS SE)

À trancher, parce que ça change le site :

- [ ] Confirmer ou retirer la `focus room` — publier une page puis la supprimer
      coûte une URL indexée qui tombe en 404
- [ ] Basculer le contact sur `contact@glowbordeaux.fr` — un service Zimbra est
      actif sur le compte OVH et un MX Plan existe sur les deux domaines, donc
      c'est une configuration, pas un achat. En attendant, l'adresse affichée
      est un gmail, ce qui se voit sur un site professionnel.

Dès que connu :

- [ ] Adresse et code postal → remplit l'adresse postale des données
      structurées et débloque la fiche Google Business Profile
- [ ] Surfaces, capacités, équipements et tarifs des espaces
- [ ] De vraies photos, puis retirer le filigrane

Après la mise en ligne, le jour même :

- [ ] Déclarer le site dans Google Search Console et y envoyer le sitemap
- [ ] Importer la propriété dans Bing Webmaster Tools
- [ ] Créer la fiche Google Business Profile (premier levier du référencement
      local pour un lieu physique)
- [ ] Se référencer sur les plateformes qui occupent les premières places :
      Peerspace, ABC Salles, Funbooker (voir [`docs/mots-cles.md`](docs/mots-cles.md))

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

## Déploiement (VPS)

Le site est 100 % statique : il suffit de servir `dist/`. Adresse officielle :
**https://glowbordeaux.fr** — `www` et le `.com` y sont redirigés en 301.
Hébergement : **IONOS**.

Trois fichiers sont fournis dans [`deploy/`](deploy/) :

| Fichier | Rôle |
| --- | --- |
| `glowbordeaux.fr.conf` | vhost Nginx : redirections, URLs sans `.html`, cache, gzip |
| `en-tetes-securite.conf` | en-têtes de sécurité, inclus par le vhost |
| `deploy.sh` | à lancer sur le VPS : `git pull`, `npm ci`, `npm run build`, publication |

Mise en place, une fois :

```bash
git clone <dépôt> /srv/glow
cp /srv/glow/deploy/en-tetes-securite.conf /etc/nginx/snippets/glow-securite.conf
cp /srv/glow/deploy/glowbordeaux.fr.conf /etc/nginx/sites-available/
ln -s /etc/nginx/sites-available/glowbordeaux.fr.conf /etc/nginx/sites-enabled/
certbot --nginx -d glowbordeaux.fr -d www.glowbordeaux.fr \
                -d glowbordeaux.com -d www.glowbordeaux.com
nginx -t && systemctl reload nginx
```

> L'en-tête `Strict-Transport-Security` impose le HTTPS pendant un an. Ne le
> laisser actif qu'une fois le certificat vérifié : tant qu'il est servi, les
> navigateurs refusent toute connexion en HTTP.

Ensuite chaque mise en ligne tient en une commande, à brancher sur un webhook
GitHub ou une tâche cron :

```bash
/srv/glow/deploy/deploy.sh
```

### DNS, côté OVH

Pour les deux domaines, faire pointer l'enregistrement `A` de `@` et de `www`
vers l'IP du VPS. **Ne pas toucher aux enregistrements `MX` ni au `TXT` SPF** :
la messagerie reste chez OVH, et les déplacer couperait les e-mails.

## À faire avant la mise en ligne

Bloquant, parce que la loi l'exige :

- [ ] Raison sociale, forme juridique, SIRET, directeur de la publication
      (`src/data/site.ts`, section `legal`) — sans quoi `/mentions-legales`
      affiche « À COMPLÉTER » à l'écran
- [ ] Confirmer l'entité IONOS exacte sur la facture (IONOS SARL ou IONOS SE)

À trancher, parce que ça change le site :

- [ ] Confirmer ou retirer la `focus room` — publier une page puis la supprimer
      coûte une URL indexée qui tombe en 404
- [ ] Basculer le contact sur `contact@glowbordeaux.fr` (MX Plan OVH déjà payé)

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

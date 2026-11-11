# glow — site vitrine

Site statique (Astro) servant de base de référencement avant l'ouverture.
Pas de réservation, pas de paiement : uniquement de la présentation et du contact.

## Commandes

```bash
npm install      # une fois
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # prévisualise dist/
```

## Où modifier le contenu

| Quoi | Où |
| --- | --- |
| Nom, accroche, adresse, contact, mentions légales | `src/data/site.ts` |
| Liste des espaces (1 espace = 1 page = 1 cible SEO) | `src/data/site.ts` |
| Textes des pages | `src/pages/*.astro` |
| Couleurs, typographies, styles communs | `src/styles/global.css` |
| Logo, images, favicon | `public/` et `public/brand/` |
| Domaine (canoniques, sitemap, Open Graph) | `astro.config.mjs` + `public/robots.txt` |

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

## Pages

| URL | Contenu |
| --- | --- |
| `/` | hero, manifeste, les trois espaces, le lieu, contact |
| `/espaces/<slug>` | une page par espace, générée depuis `espaces` dans `src/data/site.ts` |
| `/mentions-legales` | page légale, en `noindex` et hors sitemap |
| `/404` | page d'erreur |

La navigation pointe vers les ancres de l'accueil (`/#spaces`, `/#place`,
`/#contact`) ; les pages d'espace sont les cibles de référencement.

## Déploiement (VPS)

Le site est 100 % statique : il suffit de servir `dist/`.

Build sur le VPS après un `git pull` :

```bash
npm ci && npm run build
```

Exemple de vhost Nginx (URLs sans extension `.html`) :

```nginx
server {
    listen 443 ssl http2;
    server_name www.example.fr;
    root /var/www/glow/dist;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/index.html =404;
    }

    error_page 404 /404.html;

    # Les fichiers de /_astro/ portent un hash : cache long sans risque.
    location /_astro/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/xml;
}
```

Prévoir aussi la redirection permanente `example.fr` → `www.example.fr`
(ou l'inverse) : une seule version doit être accessible, sinon le référencement
se divise entre les deux.

## À faire avant la mise en ligne

- [ ] Remplacer tous les `À COMPLÉTER`
- [ ] Renseigner le domaine définitif dans `astro.config.mjs` et `public/robots.txt`
- [ ] Déposer le logo et le favicon
- [ ] Créer la fiche Google Business Profile (premier levier du référencement local)
- [ ] Déclarer le site dans Google Search Console et y envoyer le sitemap

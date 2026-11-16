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

Le site est 100 % statique : il suffit de servir `dist/`. Adresse officielle :
**https://glowbordeaux.fr** — `www` et le `.com` y sont redirigés en 301.

Deux fichiers sont fournis dans [`deploy/`](deploy/) :

| Fichier | Rôle |
| --- | --- |
| `glowbordeaux.fr.conf` | vhost Nginx : redirections, URLs sans `.html`, cache, gzip |
| `deploy.sh` | à lancer sur le VPS : `git pull`, `npm ci`, `npm run build`, publication |

Mise en place, une fois :

```bash
git clone <dépôt> /srv/glow
cp /srv/glow/deploy/glowbordeaux.fr.conf /etc/nginx/sites-available/
ln -s /etc/nginx/sites-available/glowbordeaux.fr.conf /etc/nginx/sites-enabled/
certbot --nginx -d glowbordeaux.fr -d www.glowbordeaux.fr \
                -d glowbordeaux.com -d www.glowbordeaux.com
```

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

- [ ] Remplacer tous les `À COMPLÉTER` (adresse, surfaces, capacités, mentions légales)
- [ ] Confirmer ou retirer la `focus room`
- [ ] Basculer le contact sur `contact@glowbordeaux.fr` (MX Plan OVH déjà payé)
- [ ] Afficher la date d'ouverture dès qu'elle est sûre, à la place de « Ouverture prochaine »
- [ ] Déposer le favicon
- [ ] Créer la fiche Google Business Profile (premier levier du référencement local)
- [ ] Déclarer le site dans Google Search Console et y envoyer le sitemap

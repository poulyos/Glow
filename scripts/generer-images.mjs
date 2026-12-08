/**
 * Génère le favicon et l'image de partage à partir du logotype vectoriel.
 * À relancer après toute modification du logo ou de la date d'ouverture :
 *   node scripts/generer-images.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ici = (chemin) => fileURLToPath(new URL(chemin, import.meta.url));

const CREME = '#f2f1ed';
const BRUN = '#3f1510';
const JAUNE = '#f9f087';
const TERRA = '#d3885e';
const BLEU = '#9bc0c9';
const OLIVE = '#707000';

// Le tracé du logotype, extrait du SVG de la charte.
const trace = readFileSync(ici('../src/assets/logo-glow.svg'), 'utf8').match(/ d="([^"]+)"/)[1];

// Bornes du tracé, telles que définies par le viewBox d'origine.
const LOGO = { x: -256.5, y: -650.7, l: 2041.8, h: 995.8 };

/** Place le logotype à une largeur donnée, coin haut-gauche en (x, y). */
function logotype({ x, y, largeur, couleur }) {
  const e = largeur / LOGO.l;
  const dx = x - LOGO.x * e;
  const dy = y - LOGO.y * e;
  return `<g transform="translate(${dx} ${dy}) scale(${e})"><path d="${trace}" fill="${couleur}"/></g>`;
}

/* ---------------------------------------------------------------
   Favicon : le logotype crème sur le brun de la charte, centré.
   --------------------------------------------------------------- */

const marge = 1.16;
const cote = LOGO.l * marge;
const vbX = LOGO.x + LOGO.l / 2 - cote / 2;
const vbY = LOGO.y + LOGO.h / 2 - cote / 2;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbX} ${vbY} ${cote} ${cote}" role="img" aria-label="glow">
  <rect x="${vbX}" y="${vbY}" width="${cote}" height="${cote}" fill="${BRUN}"/>
  <path d="${trace}" fill="${CREME}"/>
</svg>
`;
writeFileSync(ici('../public/favicon.svg'), faviconSvg);

const pngFavicon = (taille) =>
  sharp(Buffer.from(faviconSvg)).resize(taille, taille).png({ compressionLevel: 9 }).toBuffer();

await sharp(await pngFavicon(96)).toFile(ici('../public/favicon-96.png'));
await sharp(await pngFavicon(180)).toFile(ici('../public/apple-touch-icon.png'));

/** Assemble plusieurs PNG en un .ico (le conteneur ICO accepte des PNG depuis Vista). */
function construireIco(images) {
  const entetes = Buffer.alloc(6 + images.length * 16);
  entetes.writeUInt16LE(0, 0); // réservé
  entetes.writeUInt16LE(1, 2); // type : icône
  entetes.writeUInt16LE(images.length, 4);

  let decalage = entetes.length;
  images.forEach(({ taille, donnees }, i) => {
    const p = 6 + i * 16;
    entetes.writeUInt8(taille >= 256 ? 0 : taille, p);
    entetes.writeUInt8(taille >= 256 ? 0 : taille, p + 1);
    entetes.writeUInt8(0, p + 2); // palette
    entetes.writeUInt8(0, p + 3); // réservé
    entetes.writeUInt16LE(1, p + 4); // plans
    entetes.writeUInt16LE(32, p + 6); // bits par pixel
    entetes.writeUInt32LE(donnees.length, p + 8);
    entetes.writeUInt32LE(decalage, p + 12);
    decalage += donnees.length;
  });

  return Buffer.concat([entetes, ...images.map((i) => i.donnees)]);
}

const tailles = [16, 32, 48];
const images = [];
for (const taille of tailles) images.push({ taille, donnees: await pngFavicon(taille) });
writeFileSync(ici('../public/favicon.ico'), construireIco(images));

/* ---------------------------------------------------------------
   Image de partage (Open Graph) : 1200 × 630.
   Le texte est rendu en police système : seul le logotype, vectoriel,
   porte la typographie de la charte.
   --------------------------------------------------------------- */

const MONO = 'Consolas, DejaVu Sans Mono, monospace';
const L = 1200;
const H = 630;
const largeurLogo = 560;

const bande = [JAUNE, TERRA, BLEU, OLIVE]
  .map((c, i) => `<rect x="${(i * L) / 4}" y="0" width="${L / 4}" height="12" fill="${c}"/>`)
  .join('');

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}">
  <rect width="${L}" height="${H}" fill="${CREME}"/>
  ${bande}
  ${logotype({ x: (L - largeurLogo) / 2, y: 185, largeur: largeurLogo, couleur: BRUN })}
  <text x="${L / 2}" y="520" text-anchor="middle" font-family="${MONO}" font-size="27"
        letter-spacing="9" fill="${OLIVE}">SHARE. CREATE. INSPIRE.</text>
  <line x1="80" y1="563" x2="${L - 80}" y2="563" stroke="${BRUN}" stroke-opacity="0.18" stroke-width="1"/>
  <text x="80" y="600" font-family="${MONO}" font-size="21" letter-spacing="4" fill="${BRUN}">BORDEAUX · FRANCE</text>
  <text x="${L - 80}" y="600" text-anchor="end" font-family="${MONO}" font-size="21" letter-spacing="4"
        fill="${BRUN}">OUVERTURE AVRIL 2027</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(ici('../public/og.png'));

console.log('Généré : favicon.svg, favicon.ico, favicon-96.png, apple-touch-icon.png, og.png');

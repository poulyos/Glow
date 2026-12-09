import type { Lieu } from '../data/lieux';
import { site, espaces } from '../data/site';
import { enumerer } from './texte';

/** L'URL publique d'une page de lieu. */
export function urlLieu(lieu: Lieu): string {
  return `${lieu.type === 'quartier' ? '/quartiers' : '/villes'}/${lieu.slug}`;
}

/** La rubrique qui contient le lieu : son titre et son URL. */
export function rubrique(type: Lieu['type']) {
  return type === 'quartier'
    ? { titre: 'Les quartiers de Bordeaux', url: '/quartiers' }
    : { titre: 'Autour de Bordeaux', url: '/villes' };
}

/** Première lettre en capitale, sans toucher au reste. */
export function capitaliser(texte: string): string {
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

/**
 * Les espaces en une phrase : « un studio photo, une salle pour vos événements
 * et un espace de réunion ». Se recompose tout seul si un espace est retiré.
 */
export function etiquettes(): string {
  return enumerer(espaces.map((espace) => espace.etiquette));
}

/**
 * Les balises title et description d'une page de lieu.
 * La forme génitive — « de Mérignac », « des Chartrons », « du Bouscat » —
 * permet d'écrire « près … » sans se tromper de préposition.
 */
export function metaLieu(lieu: Lieu) {
  const debut = `Studio photo et salles près ${lieu.genitif}`;
  const complet = `${debut} | ${site.nom} Bordeaux`;

  return {
    // Google coupe au-delà d'environ 65 caractères, et il coupe par la fin :
    // sur les noms longs — Saint-Louis-de-Montferrand, Artigues-près-Bordeaux —
    // c'est la marque qui disparaît. Plutôt que de la laisser tronquer, on
    // retire « Bordeaux » du suffixe : la ville est déjà dans la description,
    // et souvent dans le nom du lieu lui-même.
    titre: complet.length <= 65 ? complet : `${debut} | ${site.nom}`,
    description: `${capitaliser(etiquettes())} à Bordeaux, à portée ${lieu.genitif}. ${site.nom} ouvre en avril 2027.`,
  };
}

/** Clé de tri alphabétique : ignore l'article initial (« les Chartrons » → « chartrons »). */
export function cleTri(lieu: Lieu): string {
  return lieu.nom.replace(/^(les|le|la|l’|l')\s*/i, '').toLocaleLowerCase('fr');
}

/** Trie une liste de lieux par ordre alphabétique français. */
export function parOrdreAlphabetique(liste: Lieu[]): Lieu[] {
  return [...liste].sort((a, b) => cleTri(a).localeCompare(cleTri(b), 'fr'));
}

/** Le fil d'Ariane d'une page de lieu, en données structurées. */
export function filAriane(lieu: Lieu, racine: string) {
  const { titre, url } = rubrique(lieu.type);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${racine}/` },
      { '@type': 'ListItem', position: 2, name: titre, item: `${racine}${url}` },
      { '@type': 'ListItem', position: 3, name: lieu.nom, item: `${racine}${urlLieu(lieu)}` },
    ],
  };
}

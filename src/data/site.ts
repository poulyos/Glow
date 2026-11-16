import glowStudio from '../assets/espaces/glow-studio.png';
import glowRoom from '../assets/espaces/glow-room.png';
import focusRoom from '../assets/espaces/focus-room.png';

/**
 * Source unique des informations du site.
 * Tout ce qui est marqué « À COMPLÉTER » doit être remplacé par les vraies données
 * avant la mise en ligne : ces champs alimentent le référencement local
 * (balises title, données structurées, pied de page, mentions légales).
 */

export const site = {
  nom: 'glow',
  baseline: 'share. create. inspire',

  /** Phrase de positionnement, reprise en meta description de l'accueil. */
  accroche:
    'Un lieu partagé et créatif à Bordeaux, pour travailler, créer, produire et se rencontrer.', // À COMPLÉTER

  /**
   * Ce qu'on annonce tant que la date d'ouverture n'est pas arrêtée.
   * Dès qu'elle est sûre, écrire par exemple « Ouverture en avril 2027 » :
   * une date précise vaut mieux, pour les visiteurs comme pour Google.
   */
  annonce: 'Ouverture prochaine',

  contact: {
    email: 'glowbordeaux@gmail.com',
    instagram: 'https://www.instagram.com/glowbordeaux/',
    // Pas de téléphone pour l'instant : rien n'est affiché tant que le champ est absent.
  },

  adresse: {
    rue: '', // À COMPLÉTER (local non signé)
    codePostal: '', // À COMPLÉTER
    ville: 'Bordeaux',
    pays: 'France',
  },

  /** Secteur visé par le référencement local. */
  zone: {
    /** Communes citées sur le site et déclarées à Google. À ajuster selon l'adresse exacte. */
    communes: ['Bordeaux', 'Mérignac', 'Pessac', 'Talence', 'Bègles', 'Le Bouscat'], // À COMPLÉTER
    /** Formulation large, employée dans les titres. */
    large: 'la métropole bordelaise',
    /** Département et région, pour les données structurées. */
    administratif: ['Gironde', 'Nouvelle-Aquitaine'],
  },

  /** Informations légales, reprises sur la page mentions légales. */
  legal: {
    raisonSociale: '', // À COMPLÉTER
    formeJuridique: '', // À COMPLÉTER
    siret: '', // À COMPLÉTER
    directeurPublication: '', // À COMPLÉTER
    hebergeur: '', // À COMPLÉTER (nom et adresse de l'hébergeur : OVH ou le VPS)
  },
} as const;

export interface Espace {
  slug: string;
  /** Numéro affiché sur la carte et dans le surtitre de la page. */
  numero: string;
  nom: string;
  /** Une ligne, sur la carte de l'accueil. */
  resume: string;
  /** Une phrase, en tête de la page dédiée : sert aussi de meta description. */
  intro: string;
  /** Paragraphes de la page dédiée. */
  description: string[];
  capacite: string;
  surface: string;
  /** Usages concrets : ce sont eux qui captent les recherches longue traîne. */
  usages: string[];
  /** Visuel d'intention : remplacé par une vraie photo dès que le lieu existe. */
  image: ImageMetadata;
  /** Description de l'image, lue par les lecteurs d'écran et par Google. */
  alt: string;
  /** Couleur du filet de la carte. */
  accent: 'bleu' | 'terra' | 'olive';
  /** Couleur de l'aplat qui tient la place de la photo. */
  visuel: 'bleu' | 'terra' | 'jaune';
}

/**
 * Un espace = une page = une cible de référencement.
 * Surfaces et capacités restent à préciser tant que le local n'est pas signé.
 */
export const espaces: Espace[] = [
  {
    slug: 'glow-studio',
    numero: '01',
    nom: 'glow studio',
    resume: 'Pour photographier, filmer et enregistrer.',
    intro:
      'Un studio équipé pour vos séances photo, vos vidéos et vos enregistrements de podcast, à Bordeaux.',
    description: [
      'Les équipements et les conditions de location seront précisés prochainement.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Photo', 'Création de contenu', 'Podcast'],
    accent: 'bleu',
    visuel: 'bleu',
    image: glowStudio,
    alt: 'Le studio de glow : fond bleu, éclairages sur pieds, fauteuil et plantes.',
  },
  {
    slug: 'glow-room',
    numero: '02',
    nom: 'glow room',
    resume: 'Pour rassembler, travailler et célébrer.',
    intro:
      'Un grand espace pour vos événements et vos journées de coworking, à Bordeaux.',
    description: [
      'Les configurations possibles et les conditions de location seront précisées prochainement.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Événement', 'Coworking'],
    accent: 'terra',
    visuel: 'terra',
    image: glowRoom,
    alt: 'La glow room : grande table en bois clair, mur terracotta et lumière du jour.',
  },
  {
    // À CONFIRMER : espace encore incertain. Supprimer cette entrée le retire
    // de l'accueil, du sitemap et des liens entre pages.
    slug: 'focus-room',
    numero: '03',
    nom: 'focus room',
    resume: 'Pour se concentrer, à deux ou à quelques-uns.',
    intro:
      'Un espace fermé pour vos réunions, vos rendez-vous professionnels et vos moments de concentration, à Bordeaux.',
    description: [
      'Les équipements et les conditions de location seront précisés prochainement.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Réunion', 'Rendez-vous pro'],
    accent: 'olive',
    visuel: 'jaune',
    image: focusRoom,
    alt: 'La focus room : mur jaune, table en bois clair, écran et tableau blanc.',
  },
];

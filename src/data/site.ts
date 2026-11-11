/**
 * Source unique des informations du site.
 * Tout ce qui est marqué « À COMPLÉTER » doit être remplacé par les vraies données
 * avant la mise en ligne : ces champs alimentent le référencement local
 * (balises title, données structurées, pied de page, mentions légales).
 */

export const site = {
  nom: 'glow',
  baseline: 'share. create. inspire',

  /** Chemin du logo exporté depuis Canva (SVG de préférence). null = logotype script provisoire. */
  logo: null as string | null,

  /** Phrase de positionnement, reprise en meta description de l'accueil. */
  accroche:
    'Un lieu partagé et créatif à Bordeaux, pour travailler, créer, produire et se rencontrer.', // À COMPLÉTER

  ouverture: 'mi-avril 2027',

  /**
   * Coordonnées fictives en attendant les vraies.
   * Le numéro appartient à la plage 05 36 49 réservée par l'Arcep à la fiction :
   * il ne sonnera jamais chez personne.
   */
  contact: {
    email: 'bonjour@glow-bordeaux.fr', // À COMPLÉTER
    telephone: '+33 5 36 49 00 00', // À COMPLÉTER — pas encore affiché, sert aux données structurées
    telephoneAffiche: '05 36 49 00 00', // À COMPLÉTER
    instagram: 'https://instagram.com/', // À COMPLÉTER
  },

  adresse: {
    rue: '', // À COMPLÉTER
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
    hebergeur: '', // À COMPLÉTER (nom et adresse du fournisseur du VPS)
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
  /** Les deux lignes inscrites dans l'aplat de la carte. */
  motVisuel: [string, string];
  /** Couleur du filet de la carte. */
  accent: 'bleu' | 'terra' | 'olive';
  /** Couleur de l'aplat qui tient la place de la photo. */
  visuel: 'bleu' | 'terra' | 'jaune';
}

/**
 * Un espace = une page = une cible de référencement.
 * Liste provisoire tant que les espaces réels de glow ne sont pas arrêtés :
 * ajouter, renommer ou supprimer une entrée met à jour la grille d'accueil,
 * la page dédiée et le sitemap.
 */
export const espaces: Espace[] = [
  {
    slug: 'studio',
    numero: '01',
    nom: 'Le studio',
    resume: 'Pour capturer, raconter et produire.',
    intro: 'Un espace équipé pour vos séances photo, tournages et productions créatives.',
    description: [
      'Les détails et équipements seront communiqués prochainement. Ouverture mi-avril 2027 à Bordeaux.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Photo', 'Vidéo'],
    motVisuel: ['IMAGE', '& SON'],
    accent: 'bleu',
    visuel: 'bleu',
  },
  {
    slug: 'atelier',
    numero: '02',
    nom: 'L’atelier',
    resume: 'Pour concevoir, fabriquer, expérimenter.',
    intro: 'Un espace modulable pour créer, fabriquer, prototyper et expérimenter.',
    description: [
      'Les détails et équipements seront communiqués prochainement. Ouverture mi-avril 2027 à Bordeaux.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Création', 'Prototype'],
    motVisuel: ['IDEAS', 'IN MOTION'],
    accent: 'terra',
    visuel: 'terra',
  },
  {
    slug: 'salle-de-reunion',
    numero: '03',
    nom: 'La salle de réunion',
    resume: 'Pour réunir les idées et les équipes.',
    intro: 'Un espace confortable pour vos réunions, ateliers et présentations.',
    description: [
      'Les détails et équipements seront communiqués prochainement. Ouverture mi-avril 2027 à Bordeaux.', // À COMPLÉTER
    ],
    capacite: 'À préciser',
    surface: 'À préciser',
    usages: ['Réunion', 'Atelier'],
    motVisuel: ['LET’S', 'MEET'],
    accent: 'olive',
    visuel: 'jaune',
  },
];

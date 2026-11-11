/**
 * Source unique des informations du site.
 * Tout ce qui est marqué « À COMPLÉTER » doit être remplacé par les vraies données
 * avant la mise en ligne : ces champs alimentent le référencement local
 * (balises title, données structurées, pied de page, mentions légales).
 */

export const site = {
  nom: 'glow',
  baseline: 'share. create. inspire',

  /** Chemin du logo exporté depuis Canva (SVG de préférence). null = logotype texte provisoire. */
  logo: null as string | null,

  /** Phrase de positionnement, reprise en meta description de l'accueil. */
  accroche:
    'Un lieu partagé pour créer, travailler et se retrouver à Bordeaux.', // À COMPLÉTER

  ouverture: 'mi-avril 2027',

  /**
   * Coordonnées fictives en attendant les vraies.
   * Le numéro appartient à la plage 05 36 49 réservée par l'Arcep à la fiction :
   * il ne sonnera jamais chez personne.
   */
  contact: {
    email: 'contact@glow-bordeaux.fr', // À COMPLÉTER
    telephone: '+33 5 36 49 00 00', // À COMPLÉTER
    telephoneAffiche: '05 36 49 00 00', // À COMPLÉTER
    instagram: 'https://www.instagram.com/glow.bordeaux/', // À COMPLÉTER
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
    /** Formulation large, employée dans les titres : « ... et dans toute {large} ». */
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
  nom: string;
  /** Une phrase : sert de résumé sur la grille et de meta description de la page. */
  resume: string;
  /** Paragraphes de la page dédiée. */
  description: string[];
  capacite: string;
  surface: string;
  /** Usages concrets : ce sont eux qui captent les recherches longue traîne. */
  usages: string[];
  /** Couleur de la charte utilisée en accent sur la carte et l'en-tête de page. */
  accent: 'jaune' | 'terracotta' | 'bleu' | 'olive';
}

/**
 * Un espace = une page = une cible de référencement.
 * Liste provisoire tant que les espaces réels de glow ne sont pas arrêtés :
 * ajouter, renommer ou supprimer une entrée met à jour la grille d'accueil,
 * la page /espaces, la page dédiée et le sitemap.
 */
export const espaces: Espace[] = [
  {
    slug: 'studio',
    nom: 'Le studio',
    resume:
      'Un studio lumineux à louer à l’heure ou à la journée pour vos prises de vue et vos tournages.',
    description: [
      'À COMPLÉTER : présentation du studio, lumière, équipement disponible, accès.',
    ],
    capacite: 'À COMPLÉTER',
    surface: 'À COMPLÉTER',
    usages: ['Shooting photo', 'Tournage', 'Création de contenu'],
    accent: 'jaune',
  },
  {
    slug: 'atelier',
    nom: 'L’atelier',
    resume:
      'Un espace de travail partagé pour les ateliers créatifs, les formations et les workshops.',
    description: [
      'À COMPLÉTER : présentation de l’atelier, mobilier, configurations possibles.',
    ],
    capacite: 'À COMPLÉTER',
    surface: 'À COMPLÉTER',
    usages: ['Atelier créatif', 'Formation', 'Workshop'],
    accent: 'terracotta',
  },
  {
    slug: 'salle-de-reunion',
    nom: 'La salle de réunion',
    resume:
      'Une salle de réunion à louer à l’heure ou à la demi-journée, à deux pas du centre.',
    description: [
      'À COMPLÉTER : présentation de la salle, équipement, capacité, options.',
    ],
    capacite: 'À COMPLÉTER',
    surface: 'À COMPLÉTER',
    usages: ['Réunion', 'Entretien', 'Présentation client'],
    accent: 'bleu',
  },
];

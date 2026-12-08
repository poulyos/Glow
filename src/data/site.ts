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

  /**
   * Phrase de positionnement, reprise en meta description de l'accueil et en
   * description du lieu dans les données structurées. Elle nomme les trois
   * prestations : ce sont elles que les gens tapent dans Google.
   */
  accroche:
    'Un lieu partagé et créatif à Bordeaux : studio photo et vidéo, salle pour vos événements et espace de réunion.',

  /**
   * La date d'ouverture, reprise partout : accroche, pied de page, image de partage.
   * Préciser le jour exact dès qu'il est arrêté.
   */
  annonce: 'Ouverture en avril 2027',

  contact: {
    // À COMPLÉTER : basculer sur contact@glowbordeaux.fr (MX Plan OVH déjà payé).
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
    /** Formulation large, employée dans les titres. */
    large: 'la métropole bordelaise',
    /** Département et région, pour les données structurées. */
    administratif: ['Gironde', 'Nouvelle-Aquitaine'],
  },

  /**
   * Informations légales, reprises sur la page mentions légales.
   *
   * La LCEN (article 6-III) impose à un éditeur professionnel d'indiquer sa
   * raison sociale, l'adresse de son siège, son téléphone, son numéro RCS, son
   * capital social et son directeur de la publication. Tant que la société
   * n'est pas immatriculée, ces champs restent vides et la page affiche
   * « À COMPLÉTER » : le trou se voit, donc il ne s'oublie pas.
   */
  legal: {
    raisonSociale: '', // À COMPLÉTER
    formeJuridique: '', // À COMPLÉTER
    capital: '', // À COMPLÉTER (capital social, en euros)
    siege: '', // À COMPLÉTER (adresse du siège social)
    telephone: '', // À COMPLÉTER (téléphone de l'éditeur, exigé par la LCEN)
    siret: '', // À COMPLÉTER
    rcs: '', // À COMPLÉTER (ville d'immatriculation et numéro)
    directeurPublication: '', // À COMPLÉTER

    /**
     * L'hébergeur, cité comme la loi l'exige : raison sociale, adresse et
     * téléphone. C'est l'entité française, celle avec qui le contrat est signé
     * quand l'hébergement est acheté sur ionos.fr.
     * Relevé le 9 décembre 2026 sur https://www.ionos.fr/terms-gtc/terms-imprint/
     */
    hebergeur: {
      nom: 'IONOS SARL',
      adresse: '7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex, France',
      telephone: '0970 808 911',
      rcs: 'RCS Sarreguemines B 431 303 775',
    },
  },
} as const;

export interface Espace {
  slug: string;
  /** Numéro affiché sur la carte et dans le surtitre de la page. */
  numero: string;
  nom: string;
  /** Une ligne, sur la carte de l'accueil. */
  resume: string;
  /**
   * Groupe nominal minuscule — « un studio photo et vidéo » — recomposable dans
   * une phrase. Sert à l'accroche de l'accueil et aux pages de quartier.
   */
  offre: string;
  /**
   * La même chose en trois mots, pour les titres et les H1 des pages de lieu.
   * C'est le mot que les gens tapent dans Google : le garder simple et courant.
   */
  etiquette: string;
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
    offre: 'un studio photo, vidéo et podcast',
    etiquette: 'un studio photo',
    intro:
      'Un studio équipé pour vos séances photo, vos tournages vidéo et vos enregistrements de podcast, à Bordeaux.',
    description: [
      "Le glow studio s'adresse aux gens qui fabriquent des images et du son : photographes, vidéastes, créateurs de contenu, marques qui photographient leurs produits, podcasteurs qui cherchent une pièce calme. On y vient pour une demi-journée de prises de vue comme pour une série d'enregistrements étalée sur plusieurs semaines.",
      "L'intérêt n'est pas seulement de louer une pièce. Le studio fait partie d'un lieu partagé : on y croise les autres personnes qui y travaillent, et il est possible d'enchaîner une séance le matin et une réunion de production l'après-midi dans l'espace d'à côté, sans changer d'adresse.",
      // À COMPLÉTER : remplacer ce paragraphe par la liste réelle des équipements
      // (éclairages, fonds, matériel son, poste de retouche) dès qu'elle est arrêtée.
      "Le détail des équipements et les conditions de location seront publiés avant l'ouverture, en avril 2027. D'ici là, écrivez-nous : si vous avez un projet daté, nous vous dirons ce qui sera possible et nous vous préviendrons dès l'ouverture des réservations.",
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
    offre: 'une grande salle pour vos événements et vos journées de coworking',
    etiquette: 'une salle pour vos événements',
    intro:
      'Une grande salle pour vos événements professionnels et vos journées de coworking, à Bordeaux.',
    description: [
      "La glow room est le grand volume du lieu : celui où l'on tient ce qui rassemble. Lancement de produit, atelier, formation, assemblée générale, after-work, tournage avec une équipe, journée de travail à plusieurs — l'espace se reconfigure selon ce que vous y faites.",
      "Le même volume sert de coworking : une grande table partagée pour les indépendants et les équipes de passage qui veulent travailler ailleurs que chez eux, dans un endroit où l'on parle aux gens. C'est la pièce qui donne son sens au mot « partagé ».",
      // À COMPLÉTER : nombre de places assises par configuration, règles sur le
      // traiteur, la sonorisation et les horaires de soirée.
      "Les configurations possibles et les conditions de location seront précisées avant l'ouverture, en avril 2027. Si vous préparez un événement pour cette période, écrivez-nous dès maintenant : nous notons les dates.",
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
    offre: 'un espace fermé pour vos réunions et vos rendez-vous',
    etiquette: 'un espace de réunion',
    intro:
      'Un espace fermé pour vos réunions, vos rendez-vous professionnels et vos moments de concentration, à Bordeaux.',
    description: [
      "La focus room est la pièce fermée du lieu, celle où l'on s'isole : un entretien, un rendez-vous client, un point d'équipe, une visioconférence qui demande du calme, ou simplement deux heures de travail sans être interrompu.",
      "C'est l'espace le plus souple du lieu, pensé pour les créneaux courts. Il convient aux indépendants qui reçoivent ponctuellement, aux équipes à distance qui ont besoin d'un point fixe à Bordeaux, et aux structures qui cherchent une salle de réunion sans louer des bureaux à l'année.",
      // À COMPLÉTER : équipements (écran, visioconférence, tableau), nombre de
      // places et durée minimale de réservation.
      "Les équipements et les conditions de location seront précisés avant l'ouverture, en avril 2027.",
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

/**
 * Un découpage géographique de la métropole, pour la page /bordeaux-metropole.
 *
 * Pourquoi un fichier à part plutôt qu'un champ `secteur` sur chaque lieu :
 * c'est un choix de présentation, pas une propriété du lieu. Un quartier
 * n'appartient pas « vraiment » à un secteur — on décide ici d'une façon de les
 * ranger, et on peut en changer sans rouvrir les quarante-quatre entrées.
 *
 * Les règles de rédaction de lieux.ts s'appliquent aux intros : vraies de ce
 * secteur-là et d'aucun autre, et aucun chiffre invérifiable.
 */
import { lieuParSlug, lieux, type Lieu } from './lieux';

export interface Secteur {
  slug: string;
  /** Titre affiché, et ancre du sommaire. */
  titre: string;
  /** Deux phrases sur ce qui caractérise le secteur. */
  intro: string;
  /** Slugs des lieux, dans l'ordre d'affichage — géographique, pas alphabétique. */
  membres: string[];
}

export const secteurs: Secteur[] = [
  {
    slug: 'centre',
    titre: 'Le centre de Bordeaux',
    intro:
      "Le Bordeaux de pierre blonde et ce qui s'y est installé depuis : boutiques, galeries, maisons de vin, agences. C'est le secteur où l'on reçoit des clients et où l'on photographie ce que l'on vend.",
    membres: [
      'chartrons',
      'jardin-public',
      'triangle-dor',
      'saint-pierre',
      'meriadeck',
      'saint-seurin',
      'saint-michel',
      'capucins',
    ],
  },
  {
    slug: 'nord',
    titre: 'Le nord et les bassins',
    intro:
      "Des Bassins à flot au lac, le secteur des reconversions : anciens hangars, chantiers navals, entrepôts devenus bureaux. Au-delà des boulevards, des communes qui s'étirent le long de la Garonne.",
    membres: [
      'bacalan',
      'bordeaux-lac',
      'grand-parc',
      'le-bouscat',
      'bruges',
      'blanquefort',
      'parempuyre',
    ],
  },
  {
    slug: 'ouest',
    titre: 'L’ouest, de Caudéran aux Jalles',
    intro:
      "Des quartiers résidentiels bordelais aux communes de la vallée des Jalles, en passant par Mérignac et ses zones d'activité. Beaucoup d'entreprises, et des sociétés qui travaillent loin du centre.",
    membres: [
      'cauderan',
      'saint-augustin',
      'merignac',
      'eysines',
      'le-haillan',
      'le-taillan-medoc',
      'saint-medard-en-jalles',
      'saint-aubin-de-medoc',
      'martignas-sur-jalle',
    ],
  },
  {
    slug: 'sud',
    titre: 'Le sud, des boulevards au campus',
    intro:
      "La gare, les boulevards, puis le campus et ses laboratoires. Un secteur d'étudiants, de chercheurs et de jeunes sociétés, où les besoins vont du tournage à la réunion d'équipe.",
    membres: [
      'belcier',
      'nansouty',
      'saint-genes',
      'talence',
      'begles',
      'pessac',
      'gradignan',
      'villenave-dornon',
    ],
  },
  {
    slug: 'rive-droite',
    titre: 'La rive droite',
    intro:
      "L'autre côté de la Garonne : les coteaux, d'anciens sites industriels reconvertis, et une vie associative et culturelle dense. Un secteur qui produit beaucoup et dispose de peu d'équipements partagés.",
    membres: [
      'la-bastide',
      'cenon',
      'lormont',
      'floirac',
      'bouliac',
      'artigues-pres-bordeaux',
      'carbon-blanc',
      'bassens',
    ],
  },
  {
    slug: 'presquile',
    titre: 'La presqu’île et le nord-est',
    intro:
      "Entre Garonne et Dordogne, la pointe nord de la métropole. Des communes plus petites, où les habitants descendent sur Bordeaux pour ce qu'ils ne trouvent pas chez eux.",
    membres: [
      'ambares-et-lagrave',
      'saint-louis-de-montferrand',
      'saint-vincent-de-paul',
      'ambes',
    ],
  },
];

/** Les lieux d'un secteur, dans l'ordre choisi ci-dessus. */
export function lieuxDuSecteur(secteur: Secteur): Lieu[] {
  return secteur.membres.map((slug) => {
    const lieu = lieuParSlug(slug);
    if (!lieu) {
      throw new Error(`secteurs.ts : « ${slug} » n'existe pas dans lieux.ts`);
    }
    return lieu;
  });
}

/*
 * Garde-fou, vérifié à chaque compilation. Sans lui, ajouter une commune à
 * lieux.ts sans la ranger dans un secteur la ferait disparaître de la page
 * sans que rien ne le signale : la commune aurait sa page, mais plus personne
 * n'y conduirait depuis le sommaire de la métropole.
 */
{
  const places = secteurs.flatMap((secteur) => secteur.membres);

  const doublons = [...new Set(places.filter((slug, i) => places.indexOf(slug) !== i))];
  if (doublons.length > 0) {
    throw new Error(`secteurs.ts : ${doublons.join(', ')} apparaît dans deux secteurs`);
  }

  const oublis = lieux.filter((lieu) => !places.includes(lieu.slug));
  if (oublis.length > 0) {
    throw new Error(
      `secteurs.ts : ${oublis.map((lieu) => lieu.slug).join(', ')} n'est rangé dans aucun secteur`,
    );
  }
}

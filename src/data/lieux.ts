/**
 * Les lieux desservis : quartiers de Bordeaux et communes de la métropole.
 * Un lieu = une page = une requête locale (« studio photo Mérignac »,
 * « salle de réunion Chartrons »…).
 *
 * Règle de rédaction, à tenir pour toute nouvelle entrée :
 *
 * 1. glow est à Bordeaux, et nulle part ailleurs. Ces pages s'adressent aux gens
 *    QUI VIENNENT de ces endroits ; elles ne prétendent jamais qu'il existe un
 *    glow à Mérignac ou à Cenon. Écrire « depuis Mérignac », jamais « glow Mérignac ».
 * 2. Chaque texte doit être vrai de ce lieu-là et d'aucun autre. Une page dont on
 *    pourrait remplacer le nom par celui de la commune voisine sans que rien ne
 *    cloche est une page que Google considère comme une page satellite, et qui
 *    dessert tout le site. Dans le doute, mieux vaut retirer la page.
 * 3. Pas d'affirmation invérifiable : aucune ligne de tram, aucun temps de trajet,
 *    aucune distance chiffrée tant que l'adresse exacte de glow n'est pas connue.
 */

export interface Lieu {
  slug: string;
  nom: string;
  type: 'quartier' | 'commune';
  /** Forme locative : « aux Chartrons », « à Mérignac », « au Bouscat ». */
  locatif: string;
  /** Forme génitive : « des Chartrons », « de Mérignac », « du Bouscat ». */
  genitif: string;
  /** Code postal, pour les communes. */
  codePostal?: string;
  /** Quartier officiel de rattachement, pour les quartiers de Bordeaux. */
  rattachement?: string;
  /** Situation géographique, sans chiffre : direction et rive. */
  situation: string;
  /** Deux ou trois phrases sur ce qu'est l'endroit. */
  portrait: string;
  /** Qui y travaille, et ce que ces gens cherchent comme espace. */
  pourQui: string;
  /** Repères connus, pour ancrer la page dans le réel. */
  reperes: string[];
  /** Slugs de lieux voisins : c'est le maillage interne entre les pages. */
  voisins: string[];
}

/* ---------------------------------------------------------------
   Les quartiers de Bordeaux
   Rattachements conformes au découpage officiel de la ville en huit quartiers.
   --------------------------------------------------------------- */

export const quartiers: Lieu[] = [
  {
    slug: 'chartrons',
    nom: 'les Chartrons',
    type: 'quartier',
    locatif: 'aux Chartrons',
    genitif: 'des Chartrons',
    rattachement: 'Chartrons - Grand Parc - Jardin Public',
    situation: 'au nord du centre, le long des quais',
    portrait:
      "Ancien quartier des négociants en vin, les Chartrons ont gardé leurs chais, leurs façades basses et leurs entrepôts reconvertis. La rue Notre-Dame y aligne les antiquaires, les galeries et les boutiques de créateurs, et le marché s'installe sur les quais le dimanche matin.",
    pourQui:
      "C'est le quartier des marques qui ont une boutique, des maisons de vin, des galeries et des agences installées dans d'anciens chais. Des gens qui photographient des produits, qui reçoivent des clients, et qui organisent des lancements plusieurs fois par an.",
    reperes: ['La rue Notre-Dame', 'Le marché des Chartrons', 'Les quais', 'Le Jardin Public'],
    voisins: ['jardin-public', 'bacalan', 'grand-parc'],
  },
  {
    slug: 'bacalan',
    nom: 'Bacalan',
    type: 'quartier',
    locatif: 'à Bacalan',
    genitif: 'de Bacalan',
    rattachement: 'Bordeaux Maritime',
    situation: 'au nord, autour des Bassins à flot',
    portrait:
      "Bacalan est le quartier qui a le plus changé de visage ces quinze dernières années. Autour des Bassins à flot, les hangars portuaires sont devenus des logements, des ateliers et des salles ; la Base sous-marine accueille des expositions monumentales et la Cité du Vin marque l'entrée du quartier.",
    pourQui:
      "On y trouve des studios de création, de jeunes entreprises, des artistes installés dans d'anciens locaux industriels. Des gens habitués aux grands volumes, qui cherchent de la hauteur sous plafond et de la lumière pour tourner, exposer ou recevoir.",
    reperes: ['La Cité du Vin', 'La Base sous-marine', 'Les Bassins à flot', 'Les Halles de Bacalan'],
    voisins: ['chartrons', 'bordeaux-lac', 'grand-parc'],
  },
  {
    slug: 'saint-pierre',
    nom: 'Saint-Pierre',
    type: 'quartier',
    locatif: 'à Saint-Pierre',
    genitif: 'de Saint-Pierre',
    rattachement: 'Bordeaux Centre',
    situation: 'au cœur du centre historique, entre la Garonne et le cours Alsace-Lorraine',
    portrait:
      "Saint-Pierre est le Bordeaux d'avant les grands axes : un lacis de ruelles piétonnes autour de la place du Parlement et de la place Saint-Pierre, des façades du XVIIIe siècle, des terrasses partout dès que le temps le permet.",
    pourQui:
      "Beaucoup de petites structures y tiennent boutique ou bureau dans des surfaces étroites : indépendants, agences de quelques personnes, commerçants. Quand il faut recevoir à plus de trois ou tenir une réunion au calme, la place manque vite.",
    reperes: ['La place du Parlement', 'La porte Cailhau', 'La place Saint-Pierre', 'Le Pont de pierre'],
    voisins: ['triangle-dor', 'saint-michel', 'capucins'],
  },
  {
    slug: 'triangle-dor',
    nom: 'le Triangle d’Or',
    type: 'quartier',
    locatif: 'au Triangle d’Or',
    genitif: 'du Triangle d’Or',
    rattachement: 'Bordeaux Centre',
    situation: 'au centre, entre le Grand Théâtre, les allées de Tourny et le cours Clemenceau',
    portrait:
      "Les trois voies qui dessinent le Triangle d'Or forment la vitrine de Bordeaux : le Grand Théâtre à une pointe, les grandes enseignes et les hôtels particuliers du XVIIIe siècle entre les deux. C'est l'adresse des maisons de luxe et des cabinets.",
    pourQui:
      "Avocats, notaires, conseils, banques privées, marques qui tiennent à une adresse centrale. Ces métiers reçoivent beaucoup, et souvent à deux ou trois : une salle fermée pour un rendez-vous, sans la mettre à l'année, est un besoin courant.",
    reperes: ['Le Grand Théâtre', 'Les allées de Tourny', 'Le cours de l’Intendance', 'La place des Quinconces'],
    voisins: ['saint-pierre', 'jardin-public', 'meriadeck'],
  },
  {
    slug: 'saint-michel',
    nom: 'Saint-Michel',
    type: 'quartier',
    locatif: 'à Saint-Michel',
    genitif: 'de Saint-Michel',
    rattachement: 'Bordeaux Sud',
    situation: 'au sud du centre, entre la flèche Saint-Michel et les quais',
    portrait:
      "Saint-Michel est le quartier le plus mêlé de Bordeaux : la brocante au pied de la flèche, le marché couvert, les cafés portugais et maghrébins, les ateliers d'artisans dans les cours. Un quartier qui vit dehors et qui parle fort.",
    pourQui:
      "Associations, collectifs, artisans, porteurs de projets culturels. Des structures qui ont besoin d'une salle pour une assemblée générale, un atelier ou une réunion publique, à un tarif qui tienne dans un budget associatif.",
    reperes: ['La flèche Saint-Michel', 'Le marché des Douves', 'La brocante', 'Les quais de Paludate'],
    voisins: ['capucins', 'saint-pierre', 'belcier'],
  },
  {
    slug: 'capucins',
    nom: 'les Capucins',
    type: 'quartier',
    locatif: 'aux Capucins',
    genitif: 'des Capucins',
    rattachement: 'Bordeaux Sud',
    situation: 'au sud du centre, entre le marché des Capucins et la place de la Victoire',
    portrait:
      "Le marché des Capucins ouvre avant l'aube et donne le ton du quartier : du commerce, de la nourriture, du monde dès six heures du matin. Un peu plus loin, la place de la Victoire concentre la vie étudiante de Bordeaux et ses nuits.",
    pourQui:
      "Métiers de bouche, jeunes marques, étudiants qui montent leur projet, photographes culinaires. Beaucoup de gens qui ont besoin de photographier ce qu'ils fabriquent, et peu de lieux pour le faire correctement.",
    reperes: ['Le marché des Capucins', 'La place de la Victoire', 'La rue Sainte-Catherine', 'La porte d’Aquitaine'],
    voisins: ['saint-michel', 'nansouty', 'saint-genes'],
  },
  {
    slug: 'meriadeck',
    nom: 'Mériadeck',
    type: 'quartier',
    locatif: 'à Mériadeck',
    genitif: 'de Mériadeck',
    rattachement: 'Bordeaux Centre',
    situation: 'à l’ouest du centre, derrière la place Gambetta',
    portrait:
      "Mériadeck est le Bordeaux des années 1970 : une dalle de béton, des tours, des esplanades en hauteur. On y a regroupé l'administration — la Région, le Département, les services de l'État — avec un centre commercial, la bibliothèque et une patinoire.",
    pourQui:
      "Administrations, organismes publics, cabinets de conseil et organismes de formation qui travaillent avec eux. Des réunions, des sessions de formation et des séminaires toute l'année, souvent dans des salles institutionnelles un peu tristes.",
    reperes: ['L’esplanade Charles-de-Gaulle', 'La bibliothèque Mériadeck', 'L’Hôtel de Région', 'La place Gambetta'],
    voisins: ['triangle-dor', 'saint-seurin', 'saint-augustin'],
  },
  {
    slug: 'jardin-public',
    nom: 'le Jardin Public',
    type: 'quartier',
    locatif: 'au Jardin Public',
    genitif: 'du Jardin Public',
    rattachement: 'Chartrons - Grand Parc - Jardin Public',
    situation: 'au nord du centre, autour du parc et de la rue Fondaudège',
    portrait:
      "Le Jardin Public donne son nom et son calme à tout le quartier : un parc à l'anglaise du XVIIIe siècle, le muséum d'histoire naturelle, et autour, les immeubles bourgeois de la rue Fondaudège et du cours de Verdun.",
    pourQui:
      "Professions libérales, cabinets médicaux, écoles privées, familles. Un quartier résidentiel où l'on travaille souvent chez soi, et où le besoin se fait sentir dès qu'il faut recevoir un client ou réunir une équipe.",
    reperes: ['Le Jardin Public', 'Le muséum de Bordeaux', 'La rue Fondaudège', 'Le cours de Verdun'],
    voisins: ['chartrons', 'saint-seurin', 'grand-parc'],
  },
  {
    slug: 'saint-seurin',
    nom: 'Saint-Seurin',
    type: 'quartier',
    locatif: 'à Saint-Seurin',
    genitif: 'de Saint-Seurin',
    rattachement: 'Bordeaux Centre',
    situation: 'à l’ouest du centre, autour de la basilique',
    portrait:
      "Autour de la basilique Saint-Seurin et de son site archéologique, le quartier aligne des immeubles de pierre blonde et des échoppes bien tenues. C'est l'un des endroits les plus calmes du centre de Bordeaux, à quelques rues de la place Gambetta.",
    pourQui:
      "Médecins, avocats, architectes, consultants installés en libéral. Des gens qui reçoivent en tête-à-tête et qui cherchent, ponctuellement, une pièce plus grande ou plus présentable que leur bureau.",
    reperes: ['La basilique Saint-Seurin', 'Le palais Gallien', 'La place des Martyrs de la Résistance', 'Le cours de Verdun'],
    voisins: ['jardin-public', 'meriadeck', 'cauderan'],
  },
  {
    slug: 'grand-parc',
    nom: 'le Grand Parc',
    type: 'quartier',
    locatif: 'au Grand Parc',
    genitif: 'du Grand Parc',
    rattachement: 'Chartrons - Grand Parc - Jardin Public',
    situation: 'au nord de Bordeaux, entre les Chartrons et les boulevards',
    portrait:
      "Grand ensemble des années 1960 longtemps regardé de haut, le Grand Parc a été rénové et s'est rouvert sur la ville. La halle des Douves lui a donné un lieu de vie, et le quartier est devenu l'un des plus mélangés de Bordeaux.",
    pourQui:
      "Un tissu associatif dense, des structures de l'économie sociale et solidaire, des familles, des indépendants qui cherchent des loyers tenables. Des besoins de salles pour des réunions, des ateliers et des assemblées.",
    reperes: ['La place de l’Europe', 'Le marché du Grand Parc', 'Le parc Rivière', 'Les boulevards'],
    voisins: ['chartrons', 'jardin-public', 'bacalan'],
  },
  {
    slug: 'nansouty',
    nom: 'Nansouty',
    type: 'quartier',
    locatif: 'à Nansouty',
    genitif: 'de Nansouty',
    rattachement: 'Nansouty - Saint-Genès',
    situation: 'au sud de Bordeaux, entre la barrière de Toulouse et les boulevards',
    portrait:
      "Nansouty est un quartier d'échoppes, ces maisons basses en pierre typiques de Bordeaux, avec leurs jardins à l'arrière. Longtemps populaire et ouvrier, il est devenu l'un des endroits les plus recherchés par les jeunes familles de la ville.",
    pourQui:
      "Beaucoup d'indépendants y travaillent depuis une pièce de leur échoppe : graphistes, développeurs, thérapeutes, artisans. Le télétravail à domicile y est la norme, et c'est précisément ce qui crée le besoin de sortir de chez soi.",
    reperes: ['La barrière de Toulouse', 'La place Nansouty', 'Le marché de Nansouty', 'Les boulevards'],
    voisins: ['saint-genes', 'capucins', 'begles'],
  },
  {
    slug: 'saint-genes',
    nom: 'Saint-Genès',
    type: 'quartier',
    locatif: 'à Saint-Genès',
    genitif: 'de Saint-Genès',
    rattachement: 'Nansouty - Saint-Genès',
    situation: 'au sud-ouest de Bordeaux, entre la place de la Victoire et les boulevards',
    portrait:
      "Saint-Genès tient sa réputation de ses écoles et de son clocher néogothique, le plus haut de Bordeaux après Saint-Michel. Un quartier d'échoppes et de petits commerces, à mi-chemin entre la vie étudiante de la Victoire et le calme des boulevards.",
    pourQui:
      "Enseignants, professions libérales, étudiants en fin de parcours qui montent leur structure. Des besoins ponctuels : un entretien, une soutenance blanche, une réunion de projet, une séance de photos pour un lancement.",
    reperes: ['L’église Saint-Genès', 'La rue de Saint-Genès', 'Le stade Chaban-Delmas', 'Les boulevards'],
    voisins: ['nansouty', 'capucins', 'talence'],
  },
  {
    slug: 'cauderan',
    nom: 'Caudéran',
    type: 'quartier',
    locatif: 'à Caudéran',
    genitif: 'de Caudéran',
    rattachement: 'Caudéran',
    situation: 'à l’ouest de Bordeaux, entre le parc Bordelais et Le Bouscat',
    portrait:
      "Commune indépendante jusqu'en 1965, Caudéran en a gardé l'allure : des rues pavillonnaires, des jardins, le parc Bordelais au milieu. C'est le quartier résidentiel de Bordeaux, calme et un peu à part du reste de la ville.",
    pourQui:
      "Familles, professions libérales, cadres qui travaillent à domicile. Un quartier où l'on vit bien mais où il n'y a presque rien pour recevoir professionnellement : ni salle, ni studio, ni espace partagé.",
    reperes: ['Le parc Bordelais', 'L’église Saint-Amand', 'Le stade Jacques-Chaban-Delmas', 'L’avenue Louis-Barthou'],
    voisins: ['le-bouscat', 'saint-seurin', 'saint-augustin'],
  },
  {
    slug: 'saint-augustin',
    nom: 'Saint-Augustin',
    type: 'quartier',
    locatif: 'à Saint-Augustin',
    genitif: 'de Saint-Augustin',
    rattachement: 'Saint Augustin - Tauzin - Alphonse Dupeux',
    situation: 'à l’ouest de Bordeaux, autour de l’hôpital Pellegrin',
    portrait:
      "Le quartier s'organise autour de deux équipements qui ne dorment jamais : le CHU Pellegrin et le stade. Entre les deux, des échoppes, des résidences étudiantes et les commerces de la place de l'Église.",
    pourQui:
      "Personnel hospitalier, étudiants en santé, laboratoires, prestataires du CHU. Des besoins de salles pour des formations, des réunions d'équipe et des tournages pédagogiques, à distance de marche de l'hôpital.",
    reperes: ['Le CHU Pellegrin', 'La place de l’Église Saint-Augustin', 'Le stade Chaban-Delmas', 'La barrière Saint-Augustin'],
    voisins: ['cauderan', 'meriadeck', 'merignac'],
  },
  {
    slug: 'la-bastide',
    nom: 'la Bastide',
    type: 'quartier',
    locatif: 'à la Bastide',
    genitif: 'de la Bastide',
    rattachement: 'La Bastide',
    situation: 'sur la rive droite, en face du centre de Bordeaux',
    portrait:
      "Seul quartier de Bordeaux sur la rive droite, la Bastide regarde la ville d'en face. L'ancienne caserne Niel y est devenue Darwin, un repaire d'entreprises, d'associations et de skateurs ; plus au nord, Brazza sort de terre sur d'anciennes friches industrielles.",
    pourQui:
      "Le quartier le plus entreprenant de Bordeaux : start-ups, collectifs, agences, artisans d'art, porteurs de projets écologiques. Un public habitué aux lieux partagés, et qui en demande davantage.",
    reperes: ['Darwin', 'Le jardin botanique', 'La place Stalingrad', 'Les quais de Queyries'],
    voisins: ['cenon', 'floirac', 'saint-pierre'],
  },
  {
    slug: 'belcier',
    nom: 'Saint-Jean Belcier',
    type: 'quartier',
    locatif: 'à Saint-Jean Belcier',
    genitif: 'de Saint-Jean Belcier',
    rattachement: 'Bordeaux Sud',
    situation: 'au sud de Bordeaux, autour de la gare Saint-Jean',
    portrait:
      "C'est le chantier de Bordeaux : autour de la gare Saint-Jean, l'opération Euratlantique a fait sortir en dix ans des immeubles de bureaux, des logements et des équipements comme la MECA. Depuis la LGV, Paris est à deux heures, et cela a tout changé pour le quartier.",
    pourQui:
      "Sièges régionaux, cabinets de conseil, équipes qui font l'aller-retour depuis Paris dans la journée. Des gens qui cherchent une salle à portée de valise de la gare, pour une réunion ou une journée de travail.",
    reperes: ['La gare Saint-Jean', 'La MECA', 'Le quartier Armagnac', 'Le pont Simone-Veil'],
    voisins: ['saint-michel', 'begles', 'floirac'],
  },
  {
    slug: 'bordeaux-lac',
    nom: 'Bordeaux Lac',
    type: 'quartier',
    locatif: 'à Bordeaux Lac',
    genitif: 'de Bordeaux Lac',
    rattachement: 'Bordeaux Maritime',
    situation: 'tout au nord de Bordeaux, autour du lac',
    portrait:
      "Bordeaux Lac n'est pas un quartier d'habitation comme les autres : c'est le secteur des grands équipements. Le parc des expositions, le palais des congrès, le stade et, à côté, l'écoquartier Ginko avec ses logements et ses commerces.",
    pourQui:
      "Exposants, organisateurs de salons, entreprises installées dans les zones d'activité du nord. Des besoins liés aux événements : une salle d'appoint, un studio pour filmer un stand, un espace de repli pendant un salon.",
    reperes: ['Le parc des expositions', 'Le palais des congrès', 'Ginko', 'Le lac'],
    voisins: ['bacalan', 'bruges', 'le-bouscat'],
  },
];

/* ---------------------------------------------------------------
   Les communes de Bordeaux Métropole, hors Bordeaux.
   Les 27 autres communes de l'intercommunalité.
   --------------------------------------------------------------- */

export const communes: Lieu[] = [
  {
    slug: 'merignac',
    nom: 'Mérignac',
    type: 'commune',
    codePostal: '33700',
    locatif: 'à Mérignac',
    genitif: 'de Mérignac',
    situation: 'à l’ouest de Bordeaux, limitrophe de la ville',
    portrait:
      "Deuxième ville de la métropole, Mérignac vit à l'heure de l'aéronautique et de l'aéroport. Les sites de Dassault, Thales et leurs sous-traitants emploient des milliers de personnes, et les zones d'activité s'étendent de l'aéroport à Mérignac Soleil.",
    pourQui:
      "Industrie, ingénierie, services aux entreprises. Des sociétés qui reçoivent des clients et des équipes de passage, et qui cherchent parfois autre chose qu'une salle d'hôtel près de l'aéroport pour un séminaire ou une présentation.",
    reperes: ['L’aéroport de Bordeaux-Mérignac', 'Le Pin Galant', 'Le parc de Bourran', 'Mérignac Soleil'],
    voisins: ['pessac', 'le-haillan', 'eysines'],
  },
  {
    slug: 'pessac',
    nom: 'Pessac',
    type: 'commune',
    codePostal: '33600',
    locatif: 'à Pessac',
    genitif: 'de Pessac',
    situation: 'au sud-ouest de Bordeaux, limitrophe de la ville',
    portrait:
      "Pessac tient à la fois de la ville universitaire et du vignoble. Le campus y occupe un vaste domaine, la cité Frugès de Le Corbusier est classée au patrimoine mondial, et les châteaux de l'appellation Pessac-Léognan commencent à quelques rues des immeubles.",
    pourQui:
      "Laboratoires, étudiants, jeunes sociétés issues de la recherche, domaines viticoles. Des besoins très différents : filmer une expérience, photographier des bouteilles, réunir un consortium de projet.",
    reperes: ['Le campus universitaire', 'La cité Frugès', 'Le château Haut-Brion', 'Le parc Razon'],
    voisins: ['talence', 'merignac', 'gradignan'],
  },
  {
    slug: 'talence',
    nom: 'Talence',
    type: 'commune',
    codePostal: '33400',
    locatif: 'à Talence',
    genitif: 'de Talence',
    situation: 'au sud de Bordeaux, limitrophe de la ville',
    portrait:
      "Talence est une ville d'étudiants : le campus déborde largement sur son territoire, et la population change de visage entre septembre et juillet. Le Forum des Arts et de la Culture et le domaine de Peixotto en sont les points de ralliement.",
    pourQui:
      "Laboratoires, écoles d'ingénieurs, associations étudiantes, jeunes entreprises issues du campus. Des gens qui organisent des événements à budget serré et qui produisent beaucoup de contenu, pour recruter comme pour lever des fonds.",
    reperes: ['Le campus de Talence', 'Le domaine de Peixotto', 'Le Forum des Arts et de la Culture', 'La barrière de Toulouse'],
    voisins: ['pessac', 'begles', 'gradignan'],
  },
  {
    slug: 'begles',
    nom: 'Bègles',
    type: 'commune',
    codePostal: '33130',
    locatif: 'à Bègles',
    genitif: 'de Bègles',
    situation: 'au sud de Bordeaux, limitrophe de la ville',
    portrait:
      "Bègles a été une ville d'usines et de salaisons avant de se réinventer. Le quartier des Terres Neuves en est le symbole, et le club de rugby, l'Union Bordeaux Bègles, lui donne une identité qui dépasse largement ses limites.",
    pourQui:
      "Artisans, petites industries, associations sportives, commerces des Rives d'Arcins. Une ville de faiseurs, où l'on fabrique des choses qu'il faut ensuite photographier et montrer.",
    reperes: ['Le stade André-Moga', 'Les Terres Neuves', 'Le parc de Mussonville', 'Les Rives d’Arcins'],
    voisins: ['villenave-dornon', 'talence', 'nansouty'],
  },
  {
    slug: 'le-bouscat',
    nom: 'Le Bouscat',
    type: 'commune',
    codePostal: '33110',
    locatif: 'au Bouscat',
    genitif: 'du Bouscat',
    situation: 'au nord-ouest de Bordeaux, limitrophe de la ville',
    portrait:
      "Le Bouscat est une petite commune dense, collée à Bordeaux au point qu'on passe de l'une à l'autre sans s'en apercevoir. L'hippodrome et le parc de l'Ermitage lui laissent de grandes respirations vertes au milieu d'un tissu résidentiel serré.",
    pourQui:
      "Professions libérales, commerces de proximité, familles. Beaucoup de gens qui travaillent à Bordeaux et vivent là, et pour qui le centre est à portée immédiate.",
    reperes: ['L’hippodrome du Bouscat', 'Le parc de la Chêneraie', 'La place Gambetta du Bouscat', 'L’Ermitage Compostelle'],
    voisins: ['cauderan', 'bruges', 'eysines'],
  },
  {
    slug: 'bruges',
    nom: 'Bruges',
    type: 'commune',
    codePostal: '33520',
    locatif: 'à Bruges',
    genitif: 'de Bruges',
    situation: 'au nord de Bordeaux, limitrophe de la ville',
    portrait:
      "Bruges associe une réserve naturelle de marais, où l'on observe les oiseaux à quelques minutes de Bordeaux, et l'une des plus grosses zones commerciales de la métropole du côté de Tanaïs. Entre les deux, des lotissements récents et une population jeune.",
    pourQui:
      "Commerces, services, sièges de PME installés dans les zones d'activité du nord. Des entreprises qui recrutent et qui ont besoin de produire des images, et qui n'ont pas de salle correcte pour réunir leurs équipes.",
    reperes: ['La réserve naturelle des marais de Bruges', 'La zone de Tanaïs', 'Le parc Ausone', 'Le château Treulon'],
    voisins: ['le-bouscat', 'blanquefort', 'bordeaux-lac'],
  },
  {
    slug: 'eysines',
    nom: 'Eysines',
    type: 'commune',
    codePostal: '33320',
    locatif: 'à Eysines',
    genitif: 'd’Eysines',
    situation: 'à l’ouest de Bordeaux',
    portrait:
      "Eysines a nourri Bordeaux pendant des siècles : ses terres maraîchères, dans la vallée des Jalles, fournissaient la ville en légumes, et la pomme de terre d'Eysines a sa fête chaque année. Les jardins sont toujours là, au milieu des lotissements.",
    pourQui:
      "Maraîchers, artisans, commerces, associations de quartier. Un tissu de très petites structures, qui ont rarement les moyens d'un espace à elles mais qui ont besoin de se montrer.",
    reperes: ['Les jardins maraîchers', 'Le parc du Vigean', 'Le Centre Simone-Signoret', 'La vallée des Jalles'],
    voisins: ['le-haillan', 'le-bouscat', 'merignac'],
  },
  {
    slug: 'le-haillan',
    nom: 'Le Haillan',
    type: 'commune',
    codePostal: '33185',
    locatif: 'au Haillan',
    genitif: 'du Haillan',
    situation: 'à l’ouest de Bordeaux',
    portrait:
      "Le Haillan vit à côté de l'aéronautique : les sites industriels de l'ouest de la métropole y emploient une part importante des habitants, et la commune a longtemps abrité le centre d'entraînement des Girondins de Bordeaux.",
    pourQui:
      "Sous-traitants industriels, bureaux d'études, PME techniques. Des entreprises qui communiquent peu mais qui, quand elles le font, ont besoin d'images propres de leurs produits et de leurs ateliers.",
    reperes: ['La zone industrielle du Haillan', 'L’Entrepôt', 'Le parc de la Chêneraie', 'La forêt du Haillan'],
    voisins: ['merignac', 'eysines', 'saint-medard-en-jalles'],
  },
  {
    slug: 'saint-medard-en-jalles',
    nom: 'Saint-Médard-en-Jalles',
    type: 'commune',
    codePostal: '33160',
    locatif: 'à Saint-Médard-en-Jalles',
    genitif: 'de Saint-Médard-en-Jalles',
    situation: 'au nord-ouest de la métropole',
    portrait:
      "Saint-Médard-en-Jalles est une ville de forêt et de propulsion spatiale : les boosters des lanceurs européens se fabriquent ici, sur des sites étendus au milieu des pins. C'est l'une des communes les plus vastes de la métropole.",
    pourQui:
      "Industrie de pointe, sous-traitance, et un tissu associatif très dense porté par une population familiale. Deux mondes qui ont le même problème : tout se passe loin du centre de Bordeaux.",
    reperes: ['Le site d’ArianeGroup', 'La forêt de Jalles', 'Le Carré des Jalles', 'Le moulin de Gajac'],
    voisins: ['le-haillan', 'saint-aubin-de-medoc', 'le-taillan-medoc'],
  },
  {
    slug: 'blanquefort',
    nom: 'Blanquefort',
    type: 'commune',
    codePostal: '33290',
    locatif: 'à Blanquefort',
    genitif: 'de Blanquefort',
    situation: 'au nord de la métropole',
    portrait:
      "Blanquefort a vécu longtemps au rythme de son usine automobile, dont la fermeture a marqué toute la métropole. La commune s'appuie aujourd'hui sur son lycée horticole, son château Dillon et un parc d'activités en reconversion.",
    pourQui:
      "Entreprises du parc d'activités, filière horticole et viticole, acteurs de la reconversion industrielle. Des structures en transformation, qui ont besoin de raconter ce qu'elles deviennent.",
    reperes: ['Le château Dillon', 'Le parc de Majolan', 'Le château de Blanquefort', 'Les Colonnes'],
    voisins: ['bruges', 'parempuyre', 'le-taillan-medoc'],
  },
  {
    slug: 'parempuyre',
    nom: 'Parempuyre',
    type: 'commune',
    codePostal: '33290',
    locatif: 'à Parempuyre',
    genitif: 'de Parempuyre',
    situation: 'au nord de la métropole, en bord de Garonne',
    portrait:
      "Parempuyre est une commune de palus et de vignes, en bordure de Garonne, à la limite du Médoc. Résidentielle et calme, elle est l'une des plus petites de la métropole par la population.",
    pourQui:
      "Domaines viticoles, artisans, indépendants installés au vert. Des gens pour qui le centre de Bordeaux est un déplacement qui se prévoit, et qui groupent donc leurs rendez-vous sur une même journée.",
    reperes: ['Le château Clément-Pichon', 'Les palus de Garonne', 'Le bourg', 'Les vignes du Médoc'],
    voisins: ['blanquefort', 'bruges', 'saint-vincent-de-paul'],
  },
  {
    slug: 'villenave-dornon',
    nom: 'Villenave-d’Ornon',
    type: 'commune',
    codePostal: '33140',
    locatif: 'à Villenave-d’Ornon',
    genitif: 'de Villenave-d’Ornon',
    situation: 'au sud de la métropole',
    portrait:
      "Villenave-d'Ornon s'étire entre la Garonne et les vignes de Graves. La recherche agronomique y est installée de longue date, et la commune a beaucoup grandi ces dernières années, le long de l'axe qui descend vers le sud.",
    pourQui:
      "Recherche, agroalimentaire, PME, commerces. Un public qui organise des journées techniques et des présentations, et qui manque de salles à taille humaine.",
    reperes: ['Le centre INRAE', 'Le château de Sarcignan', 'Le parc du Bocage', 'Le Pont de la Maye'],
    voisins: ['begles', 'gradignan', 'talence'],
  },
  {
    slug: 'gradignan',
    nom: 'Gradignan',
    type: 'commune',
    codePostal: '33170',
    locatif: 'à Gradignan',
    genitif: 'de Gradignan',
    situation: 'au sud-ouest de la métropole',
    portrait:
      "Gradignan est l'une des communes les plus vertes de la métropole : des parcs, le prieuré de Cayac sur le chemin de Compostelle, et une partie du campus. Résidentielle, familiale, à l'écart de l'agitation.",
    pourQui:
      "Professions libérales, chercheurs, familles, associations. Beaucoup de travail à domicile, et peu d'endroits sur place pour recevoir ou se réunir à plusieurs.",
    reperes: ['Le prieuré de Cayac', 'Le parc de Mandavit', 'La forêt de Gradignan', 'Le château de Laurenzane'],
    voisins: ['pessac', 'talence', 'villenave-dornon'],
  },
  {
    slug: 'cenon',
    nom: 'Cenon',
    type: 'commune',
    codePostal: '33150',
    locatif: 'à Cenon',
    genitif: 'de Cenon',
    situation: 'sur la rive droite, face à Bordeaux',
    portrait:
      "Cenon est accrochée aux coteaux de la rive droite, d'où l'on voit tout Bordeaux. Le Rocher de Palmer, salle de concert posée au sommet du parc, en a fait un point de rendez-vous culturel pour toute la métropole.",
    pourQui:
      "Associations culturelles, musiciens, structures d'insertion, jeunes entreprises de la rive droite. Un public créatif, souvent avec peu de moyens, très demandeur de lieux de production.",
    reperes: ['Le Rocher de Palmer', 'Le parc Palmer', 'Le parc du Cypressat', 'La Morlette'],
    voisins: ['lormont', 'floirac', 'la-bastide'],
  },
  {
    slug: 'floirac',
    nom: 'Floirac',
    type: 'commune',
    codePostal: '33270',
    locatif: 'à Floirac',
    genitif: 'de Floirac',
    situation: 'sur la rive droite, au sud-est de Bordeaux',
    portrait:
      "Floirac accueille la plus grande salle de spectacle de la région, l'Arkéa Arena, et garde sur ses hauteurs un observatoire astronomique du XIXe siècle. Entre les deux, des coteaux, des carrières anciennes et un centre-ville en travaux.",
    pourQui:
      "Prestataires de l'événementiel, techniciens du spectacle, producteurs. Des métiers qui gravitent autour de l'Arena et qui ont besoin d'espaces de préparation et de réunion à proximité.",
    reperes: ['L’Arkéa Arena', 'L’observatoire de Floirac', 'Le parc du Castel', 'La Burthe'],
    voisins: ['cenon', 'bouliac', 'la-bastide'],
  },
  {
    slug: 'lormont',
    nom: 'Lormont',
    type: 'commune',
    codePostal: '33310',
    locatif: 'à Lormont',
    genitif: 'de Lormont',
    situation: 'sur la rive droite, au nord-est de Bordeaux',
    portrait:
      "Lormont descend des coteaux jusqu'à la Garonne, sous le pont d'Aquitaine. Le parc de l'Ermitage, ancienne carrière devenue lac et bois, en est le poumon, et le vieux bourg garde ses ruelles au bord de l'eau.",
    pourQui:
      "Structures associatives, bailleurs, acteurs de la rénovation urbaine, artisans. Des organisations qui réunissent beaucoup de monde et qui communiquent sur des projets de terrain.",
    reperes: ['Le parc de l’Ermitage', 'Le pont d’Aquitaine', 'Le vieux Lormont', 'Bois fleuri'],
    voisins: ['cenon', 'bassens', 'carbon-blanc'],
  },
  {
    slug: 'bassens',
    nom: 'Bassens',
    type: 'commune',
    codePostal: '33530',
    locatif: 'à Bassens',
    genitif: 'de Bassens',
    situation: 'sur la rive droite, au nord de Bordeaux',
    portrait:
      "Bassens, c'est le port : l'un des terminaux du grand port maritime de Bordeaux occupe tout son front de Garonne, avec ses silos et ses grues. Le reste de la commune, sur le plateau, est résidentiel et étonnamment calme.",
    pourQui:
      "Logistique, industrie, négoce. Des entreprises techniques qui recrutent difficilement et qui ont besoin d'images pour se rendre visibles.",
    reperes: ['Le port de Bassens', 'Le parc Beauval', 'Le château Beaumont', 'Les quais'],
    voisins: ['lormont', 'carbon-blanc', 'ambares-et-lagrave'],
  },
  {
    slug: 'carbon-blanc',
    nom: 'Carbon-Blanc',
    type: 'commune',
    codePostal: '33560',
    locatif: 'à Carbon-Blanc',
    genitif: 'de Carbon-Blanc',
    situation: 'sur la rive droite, au nord-est de Bordeaux',
    portrait:
      "Carbon-Blanc est l'une des plus petites communes de la métropole par la superficie : un bourg résidentiel dense, serré entre ses voisines, avec son parc du château et ses équipements de proximité.",
    pourQui:
      "Commerces, artisans, professions libérales, associations locales. Un tissu de très petites structures pour qui tout déplacement au centre de Bordeaux doit être justifié.",
    reperes: ['Le parc du château', 'La salle Favols', 'Le bourg', 'Les coteaux'],
    voisins: ['lormont', 'bassens', 'ambares-et-lagrave'],
  },
  {
    slug: 'artigues-pres-bordeaux',
    nom: 'Artigues-près-Bordeaux',
    type: 'commune',
    codePostal: '33370',
    locatif: 'à Artigues-près-Bordeaux',
    genitif: 'd’Artigues-près-Bordeaux',
    situation: 'sur la rive droite, à l’est de Bordeaux',
    portrait:
      "Artigues-près-Bordeaux est une commune de coteaux et de vignes résiduelles, restée à l'écart de l'urbanisation lourde. Le parc du château Feydeau et la salle du Vigean en font les points de rendez-vous.",
    pourQui:
      "PME, artisans, professions libérales installés sur la rive droite. Des gens qui apprécient de travailler au calme et qui viennent à Bordeaux pour les rendez-vous qui comptent.",
    reperes: ['Le château Feydeau', 'Le parc Fongravey', 'Les coteaux', 'Le bourg'],
    voisins: ['cenon', 'carbon-blanc', 'floirac'],
  },
  {
    slug: 'bouliac',
    nom: 'Bouliac',
    type: 'commune',
    codePostal: '33270',
    locatif: 'à Bouliac',
    genitif: 'de Bouliac',
    situation: 'sur la rive droite, sur les coteaux au sud-est de Bordeaux',
    portrait:
      "Bouliac tient en haut d'un coteau, avec l'une des plus belles vues sur Bordeaux et sur la Garonne. Une commune petite, résidentielle et cossue, connue pour sa table gastronomique et pour son belvédère.",
    pourQui:
      "Dirigeants, consultants, professions libérales. Un public restreint mais exigeant, qui cherche des lieux soignés pour recevoir et qui ne se contente pas d'une salle d'hôtel.",
    reperes: ['Le belvédère', 'Le village', 'Le parc du Prince Noir', 'Les coteaux de Garonne'],
    voisins: ['floirac', 'artigues-pres-bordeaux', 'cenon'],
  },
  {
    slug: 'ambares-et-lagrave',
    nom: 'Ambarès-et-Lagrave',
    type: 'commune',
    codePostal: '33440',
    locatif: 'à Ambarès-et-Lagrave',
    genitif: 'd’Ambarès-et-Lagrave',
    situation: 'au nord-est de la métropole, entre Garonne et Dordogne',
    portrait:
      "Ambarès-et-Lagrave occupe le bas de la presqu'île, là où la Garonne et la Dordogne se rejoignent. Une commune de palus, d'activité ferroviaire et de lotissements, qui grandit vite.",
    pourQui:
      "Artisans, logistique, petites entreprises de services, associations. Une population active qui travaille souvent ailleurs dans la métropole.",
    reperes: ['Le bec d’Ambès', 'Le parc de la Blanchette', 'La gare d’Ambarès', 'Les palus'],
    voisins: ['bassens', 'carbon-blanc', 'saint-louis-de-montferrand'],
  },
  {
    slug: 'saint-louis-de-montferrand',
    nom: 'Saint-Louis-de-Montferrand',
    type: 'commune',
    codePostal: '33440',
    locatif: 'à Saint-Louis-de-Montferrand',
    genitif: 'de Saint-Louis-de-Montferrand',
    situation: 'au nord de la métropole, sur la presqu’île',
    portrait:
      "Saint-Louis-de-Montferrand est une commune de bord de Garonne, protégée par ses digues, au milieu des palus et des jalles. L'une des plus petites de la métropole, et l'une des plus rurales.",
    pourQui:
      "Artisans, agriculteurs, indépendants. Peu de structures, et aucune offre locale d'espaces de travail ou de production.",
    reperes: ['Les bords de Garonne', 'Les palus', 'Le bourg', 'Les digues'],
    voisins: ['ambares-et-lagrave', 'ambes', 'saint-vincent-de-paul'],
  },
  {
    slug: 'saint-vincent-de-paul',
    nom: 'Saint-Vincent-de-Paul',
    type: 'commune',
    codePostal: '33440',
    locatif: 'à Saint-Vincent-de-Paul',
    genitif: 'de Saint-Vincent-de-Paul',
    situation: 'au nord de la métropole, sur la presqu’île',
    portrait:
      "Saint-Vincent-de-Paul est la plus petite commune de Bordeaux Métropole par la population. Un bourg de presqu'île entre les marais et la Garonne, resté à l'écart de l'étalement urbain.",
    pourQui:
      "Très peu d'activité économique sur place : les habitants travaillent ailleurs dans la métropole, le plus souvent du côté de Bordeaux ou de la rive droite.",
    reperes: ['Le bourg', 'Les marais', 'La Garonne', 'La presqu’île'],
    voisins: ['saint-louis-de-montferrand', 'ambes', 'parempuyre'],
  },
  {
    slug: 'ambes',
    nom: 'Ambès',
    type: 'commune',
    codePostal: '33810',
    locatif: 'à Ambès',
    genitif: 'd’Ambès',
    situation: 'à la pointe nord de la métropole, au bec d’Ambès',
    portrait:
      "Ambès occupe la pointe de la presqu'île, là où la Garonne et la Dordogne forment la Gironde. C'est le secteur industriel lourd de la métropole : dépôts pétroliers, chimie, énergie, au milieu des marais.",
    pourQui:
      "Industrie, maintenance, sécurité, sous-traitance technique. Des sites qui forment beaucoup et qui communiquent peu, mais pour qui la distance au centre est réelle.",
    reperes: ['Le bec d’Ambès', 'Les dépôts pétroliers', 'Les marais', 'La Dordogne'],
    voisins: ['saint-louis-de-montferrand', 'saint-vincent-de-paul', 'ambares-et-lagrave'],
  },
  {
    slug: 'le-taillan-medoc',
    nom: 'Le Taillan-Médoc',
    type: 'commune',
    codePostal: '33320',
    locatif: 'au Taillan-Médoc',
    genitif: 'du Taillan-Médoc',
    situation: 'au nord-ouest de la métropole, à l’entrée du Médoc',
    portrait:
      "Le Taillan-Médoc marque le passage de la métropole au vignoble : le château du Taillan et ses vignes d'un côté, la forêt et les lotissements de l'autre. Une commune résidentielle, verte, en lisière.",
    pourQui:
      "Domaines viticoles, artisans, professions libérales, familles. Un public qui vit au vert et qui descend sur Bordeaux pour le travail.",
    reperes: ['Le château du Taillan', 'La forêt du Taillan', 'Le parc du château Lescombes', 'Les vignes'],
    voisins: ['blanquefort', 'saint-medard-en-jalles', 'saint-aubin-de-medoc'],
  },
  {
    slug: 'saint-aubin-de-medoc',
    nom: 'Saint-Aubin-de-Médoc',
    type: 'commune',
    codePostal: '33160',
    locatif: 'à Saint-Aubin-de-Médoc',
    genitif: 'de Saint-Aubin-de-Médoc',
    situation: 'au nord-ouest de la métropole, dans la forêt',
    portrait:
      "Saint-Aubin-de-Médoc est une commune de pins et de pavillons, à la frange forestière de la métropole. Peu dense, très verte, elle est l'une des plus éloignées du centre de Bordeaux.",
    pourQui:
      "Familles, cadres, indépendants qui ont choisi la forêt et le calme. Le télétravail y est massif, et c'est ce qui rend un point de chute à Bordeaux utile.",
    reperes: ['La forêt de Picot', 'Le bourg', 'Le parc Jean-Jaurès', 'Les Jalles'],
    voisins: ['saint-medard-en-jalles', 'le-taillan-medoc', 'martignas-sur-jalle'],
  },
  {
    slug: 'martignas-sur-jalle',
    nom: 'Martignas-sur-Jalle',
    type: 'commune',
    codePostal: '33127',
    locatif: 'à Martignas-sur-Jalle',
    genitif: 'de Martignas-sur-Jalle',
    situation: 'à l’extrême ouest de la métropole',
    portrait:
      "Martignas-sur-Jalle ferme la métropole à l'ouest, au milieu des pins et des landes. L'aéronautique y occupe un grand site industriel, et le reste de la commune est forestier et résidentiel.",
    pourQui:
      "Industrie aéronautique, sous-traitants, artisans. Des entreprises techniques et une population active qui fait le trajet vers Bordeaux ou Mérignac.",
    reperes: ['Le site industriel', 'La forêt de Martignas', 'Le lac de Martignas', 'Les landes'],
    voisins: ['saint-aubin-de-medoc', 'merignac', 'le-haillan'],
  },
];

/** Tous les lieux, quartiers et communes confondus. */
export const lieux: Lieu[] = [...quartiers, ...communes];

/** Retrouve un lieu par son slug — pour le maillage entre les pages. */
export function lieuParSlug(slug: string): Lieu | undefined {
  return lieux.find((lieu) => lieu.slug === slug);
}

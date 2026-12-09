# glow — mots-clés et cartographie des pages

Relevé du 30 novembre 2026. Ouverture prévue en avril 2027.
Les tarifs et les noms de concurrents cités sont des observations datées : à
revérifier avant toute décision commerciale.

---

## 1. Le principe : une page, un mot-clé

Une page ne se classe bien que sur une requête à la fois. Si deux pages visent la
même chose, elles se font concurrence et aucune des deux ne gagne. D'où la règle
qui structure tout le site :

| Type de page | Nombre | Mot-clé visé |
| --- | --- | --- |
| Accueil | 1 | `lieu partagé bordeaux`, `espace créatif bordeaux` |
| Page d'espace | 3 | la prestation + `bordeaux` |
| Page de quartier | 17 | la prestation + le nom du quartier |
| Page de commune | 27 | la prestation + le nom de la commune |

Soit 48 pages indexables, chacune avec son propre `title`, sa propre
`description` et son propre texte.

---

## 2. Les mots-clés prioritaires

Classés par ce qu'ils rapportent, pas par leur volume. Une requête rare mais
précise vaut mieux qu'une requête large où l'on n'arrivera jamais premier.

### Priorité 1 — intention d'achat, concurrence atteignable

Ce sont les requêtes de quelqu'un qui cherche à réserver, maintenant.

| Requête | Page qui la vise |
| --- | --- |
| `location studio photo bordeaux` | `/espaces/glow-studio` |
| `louer studio photo bordeaux` | `/espaces/glow-studio` |
| `studio photo à louer bordeaux` | `/espaces/glow-studio` |
| `studio podcast bordeaux` | `/espaces/glow-studio` |
| `location salle événement bordeaux` | `/espaces/glow-room` |
| `louer une salle bordeaux professionnel` | `/espaces/glow-room` |
| `salle de réunion bordeaux à l'heure` | `/espaces/focus-room` |
| `location salle réunion bordeaux` | `/espaces/focus-room` |

### Priorité 2 — longue traîne locale

Peu de volume par requête, mais quarante-quatre pages qui en captent chacune
quelques-unes finissent par peser. C'est le rôle des pages de lieu.

Le gabarit est toujours le même : `<prestation> <lieu>`.

- `studio photo chartrons`, `studio photo mérignac`, `studio photo bacalan`…
- `salle de réunion mérignac`, `salle de réunion talence`, `salle de réunion pessac`…
- `location salle bègles`, `location salle cenon`, `location salle le bouscat`…
- `coworking bordeaux chartrons`, `coworking talence`, `coworking mérignac`…

### La page qui tient l'ensemble

`/bordeaux-metropole` ne vise pas une requête précise. Elle couvre les
formulations larges — `studio photo bordeaux métropole`, `location salle
bordeaux et alentours`, `salle à louer près de bordeaux` — mais son vrai rôle
est le maillage interne.

Avant elle, chaque page de lieu recevait deux ou trois liens entrants, et tous
venaient de pages de lieu voisines : le même recoin du site se citait
lui-même, sans jamais être relié au reste. La page est liée depuis le pied de
page, donc depuis les cinquante-trois pages du site, et elle pointe vers les
quarante-quatre lieux. Chaque page de lieu gagne un lien entrant venu d'un
endroit que Google atteint vite.

Elle range les lieux par secteur géographique et non par ordre alphabétique,
ce qui la distingue de `/quartiers` et `/villes`. Deux sommaires alphabétiques
de plus auraient été du contenu dupliqué ; un classement par direction
correspond à la façon dont on cherche quand on vient d'ailleurs.

### Priorité 3 — requêtes d'usage

Elles ne nomment pas le lieu mais le besoin. À travailler plus tard, dans les
textes des pages d'espace et dans une éventuelle FAQ.

- `où faire un shooting photo à bordeaux`
- `salle pour lancement de produit bordeaux`
- `louer un espace pour un atelier bordeaux`
- `enregistrer un podcast bordeaux`
- `salle pour assemblée générale association bordeaux`
- `espace de travail à la journée bordeaux`

### Volontairement non visé

- `coworking bordeaux` seul : requête dominée par Wojo, Regus, Morning et les
  annuaires. Des années d'ancienneté d'avance. On la vise par les quartiers.
- `bureau à louer bordeaux` : ce n'est pas l'offre. Attirer ce public ferait
  monter le taux de rebond, ce qui dessert le reste du site.
- `salle de mariage bordeaux` : volume élevé, mais hors sujet tant que les
  conditions de location ne sont pas arrêtées.

---

## 3. Ce que fait la concurrence

Relevé sur les requêtes de priorité 1, le 30 novembre 2026.

**Le constat principal : les premières places ne sont pas tenues par des lieux,
mais par des plateformes d'annonces.** Peerspace, Giggster, Native Spaces,
Funbooker, Zipcube, ABC Salles et Workin.space occupent l'essentiel de la
première page.

Deux conséquences directes :

1. **Se référencer sur ces plateformes est un levier plus rapide que le site.**
   Une annonce sur Peerspace ou ABC Salles peut être visible en quelques jours,
   là où le site mettra des mois. Elles apportent en plus un lien vers
   glowbordeaux.fr, ce qui aide le référencement du site lui-même.
2. **Le site doit gagner là où les plateformes sont faibles** : les requêtes de
   quartier et de commune, que les annuaires traitent mal parce qu'ils n'ont pas
   de page par endroit. C'est exactement ce que font les quarante-quatre pages
   de lieu.

Lieux bordelais identifiés comme concurrents directs, à surveiller : Walter
Bordeaux, Le Lieu Événement (près de la gare Saint-Jean), Healthsquare,
Buro Connexion.

---

## 4. Repères de prix observés

À titre indicatif, pour aider à fixer les tarifs — et parce que afficher un
« à partir de » fait gagner des contacts et aide le référencement.

| Prestation | Fourchette observée à Bordeaux |
| --- | --- |
| Salle de réunion | 15 à 25 € HT de l'heure, environ 150 € HT la journée |
| Salle de réunion, demi-journée | à partir de 129 € HT |
| Salle événementielle, nue | à partir de 225 € |
| Studio photo en autonomie | environ 50 € pour 50 minutes, une personne |

Sources : pages tarifaires de Healthsquare, Regus, Buro Connexion, Walter
Bordeaux et Funbooker, consultées le 30 novembre 2026.

---

## 5. Ce qui manque encore pour que ça marche

Le balisage est en place ; le contenu ne l'est pas entièrement. Par ordre
d'effet sur le classement :

1. **Les tarifs.** Une page sans prix convertit mal et se classe mal : Google
   privilégie les pages qui répondent complètement à l'intention.
2. **Les surfaces et les capacités.** « À préciser » sur les trois pages
   d'espace. C'est le premier critère de choix d'un visiteur.
3. **Les équipements du studio.** Sans liste de matériel, la page ne peut pas
   se classer sur `studio photo équipé bordeaux`.
4. **De vraies photos.** Les visuels actuels portent un filigrane « Coming
   soon » ; des photos du lieu valent aussi pour Google Images.
5. **L'adresse.** Elle débloque la fiche Google Business Profile, qui rapporte
   davantage que le site pour un lieu physique.

Ce manque se mesure : les trois pages d'espace plafonnent entre 210 et 260
mots, quand la médiane du site est à 353 et que les pages de lieu tournent
autour de 350. Ce sont pourtant les pages qui visent les requêtes de priorité
1, celles qui rapportent. Les quatre premiers points ci-dessus sont ce qui
manque pour les remplir — et rien d'autre ne les remplira, parce qu'allonger
ces pages avec du texte d'ambiance les affaiblirait au lieu de les renforcer.

---

## 6. Règle de rédaction des pages de lieu

Rappelée ici parce qu'elle décide de la réussite ou de l'échec de toute la
démarche, et répétée en tête de `src/data/lieux.ts` :

- **glow est à Bordeaux, et nulle part ailleurs.** Les pages s'adressent aux
  gens qui viennent de ces endroits. Chaque page le dit noir sur blanc dans un
  encadré. Écrire « depuis Mérignac », jamais « glow Mérignac ».
- **Chaque texte doit être vrai de ce lieu-là et d'aucun autre.** Une page dont
  on pourrait remplacer le nom par celui de la commune voisine sans que rien ne
  cloche est une page satellite. Google les détecte, et elles pénalisent le
  site entier. Dans le doute, retirer la page plutôt que la publier.
- **Aucune affirmation invérifiable.** Pas de ligne de tram, pas de temps de
  trajet, pas de distance chiffrée tant que l'adresse exacte n'est pas connue.
  Ces éléments seront ajoutés d'un coup, une fois le local signé.

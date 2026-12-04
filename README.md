# CONSTELLATIONS

**L’atlas des savoirs de Culture et Recherche**

Application statique d’exploration du numéro 149, *La recherche indisciplinée*, automne-hiver 2025, ministère de la Culture. 34 contributions et deux textes liminaires ; aucun autre numéro n’est ajouté au pilote.

## Utiliser l’application

Quatre modes : structure du numéro, réseau des savoirs, réseau des acteurs et catalogue textuel. La couverture originale se fragmente en particules avant l’agrégation des contributions. L’animation est facultative, sans mouvement permanent, et respecte `prefers-reduced-motion`.

Les filtres portent sur les types d’entités, les parties et le statut des relations. La densité règle les entités associées, sans supprimer des contributions. Les notices présentent les sources, les affiliations publiées et des résumés signalés comme produits par IA. Les relations proposées n’attestent pas une collaboration scientifique.

La validation permet de corriger les notices et les auteurs, modifier les affiliations, valider/rejeter des entités et relations, compléter les justifications et fusionner des doublons après contrôle. Les corrections sont sauvegardées **uniquement dans le navigateur** et exportables en JSON. Elles ne sont pas synchronisées. L’import de corpus est vérifié avant utilisation.

Exports : JSON, CSV des notices/auteurs/concepts/nœuds/relations, GraphML pour Gephi, audit JSON, vue SVG/PNG. Les relations rejetées sont exclues de la vue et de GraphML, conservées dans les exports de contrôle JSON/CSV.

## Lancer localement

Node.js 22 ou supérieur. Aucune dépendance npm nécessaire.

```sh
npm run dev
```

Ouvrir http://127.0.0.1:5199/constellations/ . Le port se configure par la variable `PORT`. Ne pas ouvrir `index.html` directement avec `file://` : le corpus est chargé par `fetch`.

```sh
npm test
npm run build
```

Le résultat est dans `dist/`. Tous les chemins sont relatifs, compatibles avec GitHub Pages dans `/constellations/`.

## Corpus et méthode

Les 156 pages ont été extraites avec PyMuPDF en conservant blocs, coordonnées et tailles typographiques. Le sommaire, les signatures et les folios ont fait l’objet de contrôles spécifiques. Pagination PDF = pagination imprimée + 2. Les huit pages d’ouverture ne portent pas de folio imprimé ; leur position est établie par continuité avec les pages adjacentes.

Les 36 résumés de 80 à 150 mots sont des analyses IA **à relire**. Les référentiels thématiques et les relations d’indexation reposent sur un vocabulaire local et des occurrences sourcées, y compris dans les notes et les références. Ils forment une première proposition de dépouillement, et non un index scientifique validé. L’exhaustivité bibliographique n’implique pas l’exhaustivité des référentiels intellectuels. Aucun alignement RAMEAU, ARK, ISNI, VIAF ou BnF n’est inventé.

Voir [l’audit](docs/rapport-audit.md), [la méthode](docs/methodologie-documentaire.md), [le modèle](docs/modele-donnees.md) et [l’intégration d’un numéro](docs/ajouter-un-numero.md).

## Source et droits

[Publication officielle](https://www.culture.gouv.fr/thematiques/enseignement-superieur-et-recherche/la-revue-culture-et-recherche/la-recherche-indisciplinee). Le PDF et ses illustrations ne sont pas redistribués dans ce dépôt, à l’exception de la couverture autorisée pour le projet.

**Couverture : Cygnes, animaux liminaires et sentients, bois de Vincennes, septembre 2020 © Astrid Guillaume.** L’intégration et l’animation de la couverture reposent sur la confirmation du commanditaire en qualité de directeur de la publication et de la collection, ministère de la Culture, le 4 décembre 2026. Aucune licence générale sur les photographies n’est présumée. Voir [les droits et sources](docs/droits-et-sources.md).

L’identité de l’application est originale : police système, couleurs demandées par le commanditaire, aucun logo officiel dans l’en-tête. Les marques présentes sur la couverture restent celles de la publication source. L’interface ne revendique pas une certification DSFR ni une conformité RGAA.

## Architecture

- `public/data/CR149/` : corpus, référentiels, graphe, audit et inventaire des pages.
- `src/` : interface, rendu SVG, animation Canvas, recherche, validation, exports.
- `scripts/` : extraction, construction du corpus, audit, serveur, compilation statique.
- `tests/` : intégrité des données et parcours Playwright.
- `private/` (ignoré) : texte intégral, coordonnées PDF et éléments de vérification locaux.

Le corpus public est versionné indépendamment du rendu. Les identifiants des personnes et référentiels dérivent de leurs formes retenues ; toute fusion entre numéros exige une décision documentaire, jamais une simple similitude de nom.

## Reproduire le traitement du PDF

Installer Python, PyMuPDF et Pillow, puis :

```sh
python scripts/extraction_pdf.py /chemin/vers/CultureRecherche-149.pdf
python scripts/construction_corpus.py
python scripts/audit_corpus.py
npm test
```

L’extraction complète reste dans `private/`. La couverture publique provient de la première page rendue et convertie en WebP ; conserver son autorisation et son crédit. L’audit structurel ne remplace pas la relecture documentaire humaine.

## Publication

La tâche GitHub Actions `.github/workflows/pages.yml` vérifie les données, produit `dist/` et publie sur GitHub Pages. Dans les paramètres du dépôt, sélectionner **Pages → Source : GitHub Actions**. Aucun secret applicatif ni jeton n’est nécessaire au site.

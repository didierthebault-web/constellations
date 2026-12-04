# Méthodologie documentaire

## Périmètre et extraction

Le PDF fourni est la source principale. Son empreinte SHA-256 est conservée dans `numero.json`. L’extraction couvre 156 pages : texte brut, blocs de texte, coordonnées de chaque ligne, taille typographique. Les textes intégraux restent privés et ne sont pas inclus dans le site publié.

La mise en page comporte un corps en colonnes, des marges de signatures et de notes, des encadrés autonomes et des pages illustrées. L’ordre du texte extrait n’est pas assimilé à l’ordre de lecture. Les signatures sont récupérées par localisation des noms et des lignes de marge, puis rattachées à la contribution. Les notices publiques renvoient aux pages contenant notes, bibliographies, légendes et crédits. La transcription de ces éléments est conservée localement avec les coordonnées ; une normalisation bibliographique citation par citation reste à réaliser.

## Inventaire bibliographique

Le sommaire imprimé pages 2–3 a été comparé aux pages de début. Les 34 contributions se répartissent en 8, 8, 9 et 9 ; elles comprennent les encadrés des pages 32 et 44. L’édito et la préface donnent deux notices supplémentaires. La préface est transcrite sous son titre développé, et non le simple libellé du sommaire. Les différences de casse et les espaces typographiques ont été normalisés sans reformuler les titres.

Les bornes de fin reposent sur les départs suivants et les fins de parties, avec vérification des pages limites. `inventaire-pages.json` classe chaque page, y compris les pages blanches, les ouvertures de partie, le sommaire, les pages consacrées à la collection, le comité éditorial et le colophon. Les folios imprimés 1–152 correspondent aux pages PDF 3–154. Les huit ouvertures sans folio ont une pagination déduite des folios voisins, ce qui est indiqué dans l’audit.

## Analyse intellectuelle et prudence d’indexation

Les résumés français de 80 à 150 mots sont générés par IA à partir des textes et de leur structure éditoriale ; ils sont marqués comme propositions à valider. Les sujets, disciplines, concepts, projets et méthodes utilisent des vocabulaires locaux normalisés. Le repérage lexical donne une page de preuve pour chaque relation. Il prend aussi en compte des notes ou bibliographies : une occurrence ne suffit donc pas à établir qu’un article mobilise réellement une discipline ou décrit une méthode. C’est pourquoi ces liens sont proposés et modifiables, et non automatiquement validés.

Les institutions sont repérées selon des formes explicites et des sigles attestés. Une mention est distincte d’une affiliation. Les liens `EST_AFFILIE_A` reposent uniquement sur les signatures. Les données décrivent l’état publié en 2025, sans prétendre refléter des fonctions actuelles. Les projets incluent des programmes, chaires et dispositifs cités : le statut du lien doit être examiné pour distinguer présentation centrale et mention incidente.

Aucune collaboration n’est déduite d’un sujet partagé. Les contributions renvoient à des nœuds concepts communs ; aucun produit cartésien de liens entre articles n’est créé. Les identifiants d’autorité externes restent vides tant qu’ils ne sont pas vérifiés. Les correspondances RAMEAU et les synonymes doivent faire l’objet d’un travail d’autorité ultérieur. Les variantes utilisées pour la recherche locale ne constituent pas une validation terminologique externe.

## Validation humaine

Le statut « attesté » décrit une présence explicite dans le PDF ; il ne signifie pas « validé humainement ». Le corpus livré ne contient aucune validation humaine attribuée artificiellement. Les formes institutionnelles, les résumés et la pertinence des indexations doivent être relus sur la source. Une personne identifiée peut corriger une notice, modifier une affiliation, valider ou rejeter une relation et fusionner des doublons après examen. Une justification et un nom de relecteur sont requis.

Le journal conserve les valeurs avant et après correction. Les décisions restent locales au navigateur. Leur publication nécessite l’export du corpus corrigé, un contrôle, puis un nouveau déploiement. La fusion d’homonymes n’est jamais automatique.

## Limites de cette livraison

L’extraction matérielle et l’inventaire bibliographique sont complets. Les référentiels intellectuels constituent une première extraction assistée : leur exhaustivité et leur précision ne sont pas certifiées. Les résumés et propositions ne remplacent pas une validation documentaire experte. Les notes et bibliographies ne sont pas encore des entités interrogeables citation par citation. L’export UNIMARC reste une extension prévue. Aucune conformité RGAA n’est déclarée sans audit complet.

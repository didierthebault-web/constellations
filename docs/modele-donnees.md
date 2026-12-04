# Modèle de données

`corpus.json` est le fichier chargé par l’application. Les fichiers séparés (`articles`, `auteurs`, `institutions`, `concepts`, `disciplines`, `projets`, `methodes`, `parties`, `numero`, `graph`, `audit`) permettent la réutilisation et le contrôle. Après une correction exportée, le fichier canonique est le corpus complet ; régénérer les fichiers séparés avant une publication institutionnelle.

## Entités

Les types sont `issue`, `part`, `contribution`, `author`, `institution`, `discipline`, `concept`, `project`, `method`. Les identifiants de notices `CR149-p008` sont fondés sur le numéro et la page de départ. Les identifiants des référentiels sont des empreintes de formes retenues préfixées par leur type ; l’identité persistante doit être conservée lors d’une correction de libellé. Ne jamais réunir des homonymes sans preuve.

Chaque notice comporte titre original, type, partie, signatures, affiliations littérales, pages imprimées/PDF, date, résumé, mode de production, statut d’analyse, liens de référentiels et localisateurs des notes, bibliographies et illustrations. Les sous-titres ne sont pas séparés artificiellement lorsqu’ils font partie du titre complet. Le champ `subtitle` reste alors nul. Le sujet principal reprend le titre dans cette première version, sans prétendre constituer une vedette-matière validée.

## Relations

Une relation contient `id`, `source`, `target`, `type`, `status`, `justification`, `documentSource`, `production`, et `validation`. Les sources donnent l’URL, les pages imprimées et PDF et l’empreinte du document. Les relations lexicales contiennent aussi le terme et la page d’occurrence. Types effectivement utilisés : `CONTIENT`, `A_POUR_AUTEUR`, `EST_AFFILIE_A`, `TRAITE_DE`, `MOBILISE_DISCIPLINE`, `PRESENTE_PROJET`, `DECRIT_METHODE`, `MENTIONNE_INSTITUTION`. `CITE`, `PARTAGE_DESCRIPTEUR`, `EST_ASSOCIE_A` sont réservés aux extensions ; aucune relation factice n’est créée pour compléter la liste.

Statuts : `attested`, `proposed`, `semantic`, `validated`, `rejected`. Le dernier est exclu des vues et du GraphML. Les tailles des nœuds représentent leur type, aucune importance scientifique implicite. Relations attestées en trait continu, indexation en tirets, rapprochement sémantique en pointillés.

## Corrections

Le corpus corrigé est stocké sous `constellations.corpus.v1` dans `localStorage`. Les modifications portent sur les objets canoniques et les nœuds associés sont synchronisés. `validationLog` conserve les décisions. L’import vérifie schéma, identifiants, références et paginations. Le format est statique : aucune API ni clé privée n’est utilisée par l’application.

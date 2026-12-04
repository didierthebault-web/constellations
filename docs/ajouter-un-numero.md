# Ajouter un numéro

1. Obtenir le PDF de référence, son URL officielle et les droits des éléments à republier. Conserver une empreinte et les conditions de réutilisation.
2. Exécuter l’extraction dans un dossier privé propre au numéro. Conserver blocs, coordonnées, colonnes et images de contrôle.
3. Transcrire le sommaire ; identifier les encadrés, textes liminaires et unités hors sommaire. Construire la correspondance de chaque page imprimée avec les pages PDF. Ne pas supposer que le décalage +2 du pilote s’applique à un autre numéro.
4. Dépouiller chaque contribution, ses signatures, affiliations, résumés existants, notes, bibliographie et légendes. Rédiger les résumés analytiques en signalant les productions IA.
5. Normaliser les référentiels. Rapprocher les formes des personnes et organismes de celles déjà présentes, en vérifiant les identités, les homonymies et l’historique des affiliations. Vérifier les autorités externes avant tout ajout d’identifiant.
6. Faire valider les notices et les relations sur les sources, avec relecteur, date et justification. Ne pas transformer une proximité thématique en collaboration.
7. Générer les nœuds et relations avec des identifiants stables, des sources précises et des statuts explicites. Le répertoire `public/data/CRxxx/` doit être autonome.
8. Exécuter l’audit des titres, signatures, folios, identifiants, sources, orphelins et dédoublonnages. Calculer les statistiques depuis le résultat réel.
9. Ajouter une entrée réelle dans `collection.json`. Adapter le chargeur du corpus pour sélectionner cette entrée (le pilote charge actuellement CR149), puis généraliser le nombre et la disposition des parties. L’architecture de données n’impose aucune refonte des référentiels.
10. Tester recherche, filtres, liens PDF, catalogue, export/import, animation et accessibilité sur ordinateur/mobile. Construire `dist/` et déployer après contrôle documentaire et des droits.

Le pilote est conçu pour isoler données et visualisation, mais son numéro central, ses quatre parties et certaines références bibliographiques de l’interface sont actuellement configurés pour le n°149. Leur paramétrage est une étape explicite lors de l’intégration réelle du deuxième numéro. Ne pas fabriquer un autre corpus pour tester la collection publique.

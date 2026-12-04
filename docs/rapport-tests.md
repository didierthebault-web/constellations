# Rapport de recette — Constellations

Recette du 4 décembre 2026. Corpus pilote n°149. Les données de test de correction et de fusion sont isolées dans des contextes de navigateur temporaires ; elles ne sont jamais versées au corpus publié.

## Données documentaires

Les contrôles structurels passent : 34 contributions, 36 unités éditoriales, 74 auteurs, 103 institutions repérées, 46 concepts, 29 disciplines, 53 projets/programmes/dispositifs, 24 méthodes, 370 nœuds et 1 078 relations. Aucun identifiant dupliqué, aucune référence cassée, aucun nœud orphelin et aucune relation sans source ou justification. Les 36 résumés respectent la plage de 80 à 150 mots. Les folios imprimés et les 36 ancres PDF sont vérifiés.

Ces contrôles ne valident pas la pertinence intellectuelle des propositions. Les 603 relations d’indexation restent à examiner humainement. Les 475 relations attestées décrivent la structure, les signatures, les affiliations publiées et les mentions d’organismes.

## Parcours fonctionnels Playwright

19 contrôles de parcours passent, sans erreur JavaScript :

- Couverture originale chargée ; animation Particle Burst complète et graphe final de 41 nœuds structurels.
- Accès clavier aux 36 notices et contrôle de leurs liens PDF.
- Déploiement local des relations ; navigation par concept et contributions associées.
- Recherche multichamp, combinaison de termes, casse et accents, recherche sans résultat.
- Filtres de parties, types, statut et densité ; réseaux des savoirs et des acteurs.
- Zoom, ajustement à l’écran et affichage des libellés ; catalogue de 36 notices.
- Dix formats d’export téléchargés ; GraphML analysé comme XML valide.
- Correction persistante après rechargement ; import d’un corpus valide et refus d’un fichier invalide.
- Réduction des animations selon la préférence système ; contrôle mobile 390 × 844 sans débordement horizontal.

Quatre contrôles supplémentaires passent : rejet d’une relation et exclusion du graphe, fusion contrôlée avec redirection/dédoublonnage des relations, repositionnement au clavier et déplacement à la souris. Captures effectuées à 1920 × 1080 et sur mobile. Les PNG complets peuvent être plus hauts que la fenêtre, en particulier le catalogue mobile.

## Accessibilité automatisée

axe-core, règles WCAG 2 A/AA et WCAG 2.1 AA, sur onze vues : introduction, structure avec notice, réseau des savoirs, réseau des acteurs, catalogue, état du corpus, validation, exports, collection, à propos et introduction mobile. **Aucune violation détectée** dans le contrôle exécuté. Il reste nécessaire d’effectuer les contrôles humains, dont la lecture au lecteur d’écran, la compréhension du graphe et l’audit RGAA complet. Aucune déclaration de conformité n’est faite.

## Source officielle

Le téléchargement officiel retourne HTTP 200 et `application/pdf`, pour 14 760 850 octets. L’empreinte SHA-256 est identique à celle du document joint. Ce contrôle confirme que les ancres de lecture utilisent le PDF effectivement dépouillé. Voir `tests/source-officielle.json`.

## Preuves

- [Résultats de parcours](tests/browser-report.json).
- [Contrôles avancés de validation](tests/validation-report.json).
- [Accessibilité automatisée](tests/accessibility.json).
- [Vérification du PDF officiel](tests/source-officielle.json).
- [Vue initiale](captures/desktop-intro.png), [graphe et notice](captures/desktop-graphe.png), [animation](captures/particle-burst.png), [mobile](captures/mobile-intro.png), [catalogue mobile](captures/mobile-catalogue.png).

Les tests navigateur utilisent le Playwright du runtime Codex disponible sur le poste. Pour les reproduire ailleurs, installer Playwright et axe-core dans un environnement de test, adapter le chemin du navigateur ou définir `CHROMIUM_PATH` et `TEST_URL`. Ils ne constituent pas une dépendance du site statique.

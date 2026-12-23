# Monday Chill OptiMIST Meeting · V2.2

Publier **le contenu** de ce dossier à la racine de `joebar95/optimist-monday-v2`, en remplaçant les fichiers existants. Conserver le dépôt et son adresse GitHub Pages. Le fichier musical n'est jamais inclus dans le dépôt : il reste dans IndexedDB, avec les mêmes clés que la V2.1.

## Fonctions
- Accueil et lecteur musical ; import, volume, boucle et suppression dans Paramètres.
- Réunion : absences, rotation des rôles, citations, icebreakers et timer, Mood Meter anonyme, question surprise.
- Parking des idées et historique local.

## Limites connues
- Version de développement : bibliothèques de contenus encore réduites, gestion des membres et rôles non éditable, pas encore d'export/import JSON ni de tests automatisés complets.
- Les données des réunions sont dans localStorage ; la musique est dans IndexedDB. Ne pas supprimer la PWA ou ses données avant sauvegarde.
- Le mode hors ligne doit être testé sur iPhone après un premier chargement connecté.

## Publication
Dans Settings → Pages, sélectionner GitHub Actions. Vérifier la coche verte dans Actions, puis ouvrir https://joebar95.github.io/optimist-monday-v2/ sur iPhone.

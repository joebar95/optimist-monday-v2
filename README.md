# Monday Chill OptiMIST Meeting V2.4

## Déploiement
Remplacer les fichiers correspondants à la racine du dépôt `joebar95/optimist-monday-v2`, **sans supprimer l'application de l'iPhone**. Conserver `.github/workflows/deploy.yml`. Dans GitHub Settings > Pages, choisir GitHub Actions. Vérifier que build et deploy sont verts. Ouvrir https://joebar95.github.io/optimist-monday-v2/.

## Nouveautés
- Accueil inchangé dans son principe : musique et bouton démarrer.
- Parcours en 8 étapes : Mood Meter, citation, icebreaker, rôles, question surprise, débriefing COPIL MT DI, débriefing OptiMIST, checklist Expert Business / Pôle Data / Pôle Change Management.
- Boutons Précédent, Terminer l'étape, Suivant fixés au-dessus de la barre de navigation.
- Rôles en quatre pilules colorées ; sélection des **présents**.
- Notes de débriefing et checklist sauvegardées localement.
- Import audio dans Paramètres. Le fichier audio reste uniquement dans IndexedDB (`optimist-monday-v2`, clé `track`), compatible avec la V2.1.
- Export JSON des données de réunion et des idées (sans musique).

## Limites à tester et compléter
- Compilation et tests structurels exécutés ; essai sur iPhone non exécuté ici.
- Bibliothèques initiales de contenus réduites par rapport au cahier des charges complet.
- Les données des réunions restent en localStorage ; ne pas effacer les données Safari ou désinstaller la PWA.
- Le bouton Export sauvegarde les réunions et idées, pas le fichier musical. L'import/restauration JSON n'est pas encore inclus.
- Le Service Worker garde le shell en cache, mais le fonctionnement hors ligne doit être validé sur l'iPhone réel.

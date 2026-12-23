# OptiMIST Monday V2.1 – Monday Chill

## Déploiement GitHub Pages
1. Téléverser **le contenu** de ce ZIP à la racine du dépôt `joebar95/optimist-monday-v2` (ne pas téléverser le dossier parent).
2. Dans Settings → Pages → Build and deployment, choisir **GitHub Actions**.
3. Dans Actions, vérifier que `Build and deploy PWA` passe au vert.
4. Ouvrir https://joebar95.github.io/optimist-monday-v2/ sur iPhone avec Safari.
5. Partager → Sur l’écran d’accueil → Ouvrir comme app web → Ajouter.
6. Importer le `.m4a` via Fichiers, activer le son puis Lecture.

## Sécurité
Aucun fichier audio n'est envoyé au dépôt ni à un serveur. Le fichier est enregistré dans IndexedDB sur l'appareil. Ne jamais téléverser le `.m4a` sur GitHub. Exporter les données importantes avant de supprimer la PWA ou vider les données Safari.

## Limites V2.1
- Le bouton Démarrer la réunion arrête la musique avec fondu, mais le parcours de réunion sera développé en V2.2.
- Les restrictions Safari/iOS et le stockage persistant doivent être testés sur un iPhone réel.
- Les fichiers DRM ne sont pas contournés ; un fichier illisible est refusé.
- La PWA ne garantit pas une conservation éternelle des données locales. Une fonction export JSON arrivera avec la V2.3.
- L'icône SVG peut être moins bien prise en charge comme apple-touch-icon sur certains iPhone ; une icône PNG sera à prévoir avant la version finale.

## Développement
`npm install && npm run build` puis `npm run dev`.

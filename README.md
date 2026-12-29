# Chauffage Info Service

Préproduction d’un site statique sur la pompe à chaleur air/eau. Node.js 22 ou version ultérieure. La construction et le lancement ne nécessitent aucun paquet tiers.

```sh
npm start
npm run check
```

Le serveur de préproduction écoute sur [localhost:4173](http://localhost:4173). `npm run build` génère le site dans `dist/`. Un hébergeur statique doit servir les fichiers `index.html` au niveau de chaque répertoire et utiliser `404.html` avec un statut HTTP 404.

- [Accueil et financement](http://localhost:4173/)
- [Questionnaire intégré](http://localhost:4173/#eligibilite)
- [Landing Meta avec paramètres UTM](http://localhost:4173/aides-pompe-a-chaleur/?utm_source=facebook&utm_medium=paid_social&utm_campaign=demo)
- [Questionnaire de démonstration](http://localhost:4173/questionnaire/)
- [Journal](http://localhost:4173/blog/)

## Configuration et contenus

`config.mjs` regroupe l’identité, le domaine, les coordonnées, les mentions légales, l’offre et les futures pages régionales. Les neuf régions envisagées restent disponibles dans la configuration. Pour générer une page, ajoutez à `activeRegions` un objet avec `name`, `description`, `localDetail` et `source`. Renseignez une information locale vérifiée par région.

Les trois exemples de financement sont dans `content/financing.mjs`. Les lignes de total et de reste à payer sont calculées à la construction. Les devis et primes CEE sont fictifs. Le bouton WhatsApp apparaît désactivé tant que le numéro international n’est pas renseigné dans `config.mjs`.

Les articles sont dans `content/articles/`. Pour en ajouter un, reprenez l’en-tête d’un fichier existant. L’en-tête contient un champ par ligne et le corps prend en charge les paragraphes, les titres H2/H3, les listes, le gras et les liens internes. Le sommaire, les articles associés, les archives paginées par catégorie et le sitemap sont générés à la construction. Les catégories sont définies dans `content/pages.mjs`. Seules les catégories contenant des articles figurent dans la navigation.

Les pages sont rendues en HTML. La préproduction locale bloque l’indexation. Pour le lancement, renseignez le domaine et activez `indexable` afin de générer les directives pour OAI-SearchBot, Googlebot et Bingbot. Soumettez ensuite le sitemap sur Search Console et Bing Webmaster Tools. Le serveur local conserve toujours un en-tête `X-Robots-Tag: noindex, nofollow`.

Les photographies documentent le type d’habitat et sont créditées sur les pages. Les surfaces des maisons et leurs caractéristiques techniques ne sont pas connues. Les fichiers JPEG, WebP et AVIF ont été redimensionnés et réencodés à partir des originaux cités sous les images. Manrope est fourni localement sous licence SIL OFL.

## Données et mise en ligne

Le questionnaire repose sur des valeurs prédéfinies et des profils fictifs. Les réponses restent en mémoire et sont effacées à la fin ou au rechargement de la page. Aucun endpoint de collecte, stockage navigateur, cookie publicitaire ou appel à un prestataire n’est configuré.

`public/attribution.js` conserve uniquement les paramètres de campagne autorisés dans les liens internes et reconnaît un référent `chatgpt.com`. Pour une future intégration Meta, garder le point d’entrée de mesure indépendant du questionnaire et limiter les événements à des noms autorisés et aux métadonnées de campagne nécessaires. Les réponses, le revenu et les coordonnées doivent rester hors des événements Pixel et CAPI. Préparer le consentement et la déduplication avant de connecter ces outils.

Avant toute collecte, renseigner le partenaire et les mentions légales, finaliser la politique de confidentialité et valider le parcours de demande de rappel selon les [règles de Service Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F33267). L’offre commerciale à 1 € nécessite la documentation de ses conditions et une validation réelle avant d’activer `offer.enabled`. Mesurer PageSpeed Insights sur le domaine final.

Pour la promesse « jusqu’à 100 % », utiliser `offer.fullFundingEnabled` et `offer.fullFundingTerms` après validation des conditions. Les deux accroches promotionnelles sont désactivées par défaut.

La galerie avant/après n’apparaît que lorsque `completedProjects` contient des projets authentiques approuvés par le partenaire. Chaque entrée contient un `title` et deux objets `before` et `after` avec `src` (fichier dans `/images/`), `alt` et `credit`. Les fichiers appartiennent à `public/images/`.

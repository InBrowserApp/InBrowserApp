## Exporter l’historique du navigateur en CSV

Utilisez une copie de votre propre profil de navigateur de bureau. Trouvez d’abord son dossier, puis quittez complètement ce navigateur avant de copier la base. Sinon, les visites récentes peuvent rester dans un journal d’écriture anticipée séparé. Rouvrez cet outil et choisissez la copie.

- **Chrome ou Edge** — Trouvez le chemin du profil dans `chrome://version` ou `edge://version`. Copiez le fichier `History` sans extension de ce dossier.
- **Firefox** — Ouvrez `about:support` et trouvez le dossier du profil. Copiez `places.sqlite`. Seules les visites sont exportées, pas les marque-pages.

Pour un JSON Google Takeout, utilisez [Historique Chrome en CSV](../chrome-history-to-csv-converter/). Pour des marque-pages exportés en HTML, utilisez [Marque-pages en CSV](../bookmarks-to-csv-converter/).

## Que représente chaque ligne ?

Chaque visite enregistrée occupe une ligne, les plus récentes en premier. Deux visites à la même page donnent deux lignes. Le titre vient de l’enregistrement de la page et peut avoir changé depuis la visite. Une visite indique l’ouverture de la page, pas sa durée de consultation.

Le convertisseur tient compte des dates d’origine différentes de Chromium et Firefox. Par exemple, `visited_utc` peut afficher `2024-01-01T00:00:00.123456Z`. Importez cette colonne comme texte dans Excel pour conserver les six décimales. Regroupez par `hostname` pour compter les visites par hôte.

## Avant de partager le CSV

La base reste dans ce navigateur. Le CSV contient les adresses complètes, qui peuvent révéler recherches, liens privés ou données de compte. Vérifiez les colonnes `url` et `title` dans l’[éditeur CSV](../csv-editor/) avant de partager. Une apostrophe précède le texte susceptible d’être interprété comme formule de tableur.

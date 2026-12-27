## Comment exporter l’historique Chrome en CSV ?

Dans Google Takeout, sélectionnez Chrome et incluez l’historique de navigation. Téléchargez et décompressez l’archive, puis choisissez le fichier JSON de l’historique dans le dossier Chrome. Il s’appelle souvent `History.json`. Le convertisseur recherche le tableau `Browser History`, le nom du fichier peut donc varier. Les archives ZIP, les bases de données des profils Chrome et les exports de « Mon activité » de Google ne sont pas pris en charge.

Vérifiez l’aperçu et téléchargez le CSV. Chaque visite occupe une ligne dans l’ordre d’origine, même si vous avez consulté la même page plusieurs fois. Dans Excel, regroupez les lignes par `hostname` pour compter les visites ou triez-les par `visited_utc` pour retrouver leur chronologie. Ces données ne mesurent pas le temps passé sur une page.

## Que signifient les colonnes ?

- `visited_utc` est calculé à partir de `time_usec`, le nombre de microsecondes écoulées depuis l’origine du temps Unix. Par exemple, `1704067200123456` donne `2024-01-01T00:00:00.123456Z`. Importez ces deux colonnes au format texte dans Excel pour conserver tous les chiffres.
- `hostname` conserve les sous-domaines. Pour `https://docs.example.org/guide`, il vaut `docs.example.org`. Si aucun hôte n’est identifiable, la cellule reste vide et la visite ne compte pas dans le nombre d’hôtes distincts.
- `title` et `url` indiquent le titre et l’adresse de la page. Le champ `page_transition` décrit le mode d’accès enregistré par Chrome, par exemple `LINK` ou `TYPED`. Les titres et les types de transition manquants restent vides.

## Mon historique reste-t-il privé ?

Le traitement est local. Le convertisseur ne charge ni les pages ni leurs icônes et exclut les identifiants clients. Le CSV en UTF-8 utilise la virgule comme séparateur et ajoute une apostrophe devant les textes susceptibles d’être interprétés comme des formules. Avant tout partage, vérifiez les URL complètes et les titres. Ils peuvent révéler vos recherches, des liens vers des documents privés ou des informations de compte.

Pour les favoris enregistrés, utilisez le [convertisseur de favoris en CSV](/fr/tools/bookmarks-to-csv-converter/). Pour filtrer les lignes avant de partager le fichier, ouvrez-le dans l’[éditeur CSV](/fr/tools/csv-editor/).

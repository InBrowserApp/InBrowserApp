## Transformer une sauvegarde du navigateur en fichier à importer

Avec une copie d’un ancien profil Chrome ou Edge, vous pouvez transférer vos favoris sans ouvrir ce profil. Choisissez un fichier `Bookmarks` ou `Bookmarks.bak`, vérifiez l’aperçu puis téléchargez `bookmarks.html`. La conversion s’effectue en local.

### Quel fichier choisir ?

- Travaillez sur une copie. Dans un dossier de profil Chromium tel que `Default` ou `Profile 1`, cherchez le fichier `Bookmarks` sans extension. Si le navigateur est ouvert, consultez le chemin du profil sur `chrome://version` ou `edge://version`.
- Le fichier `Bookmarks.bak`, s’il existe, peut contenir une version antérieure. Ouvrez les deux fichiers séparément pour les comparer. Seuls les liens encore présents dans le fichier choisi sont récupérables.
- Un export HTML peut être importé directement. Pour une liste d’URL ou un tableur, utilisez le [générateur HTML de favoris](../bookmarks-html-generator/).

### Importer le fichier HTML

Dans le navigateur de destination, ouvrez le gestionnaire de favoris ou de marque-pages. Choisissez l’importation depuis un fichier HTML puis sélectionnez le fichier téléchargé. Un second import peut créer des doublons.

La hiérarchie des dossiers et l’ordre des liens sont conservés. Un lien placé dans deux dossiers reste présent dans chacun. Seuls les liens HTTP et HTTPS sont inclus. Les entrées mal formées, les commandes du navigateur, les fichiers locaux et les liens contenant un identifiant ou un mot de passe sont ignorés. Gardez le fichier en lieu sûr, car les titres et URL peuvent être privés. Pour les examiner dans un tableur, [convertissez les favoris en CSV](../bookmarks-to-csv-converter/).

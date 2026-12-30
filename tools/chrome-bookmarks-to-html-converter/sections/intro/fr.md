## Trouver une sauvegarde des favoris Chrome ou Edge

Utilisez ce convertisseur si vous possédez une copie d’un ancien profil sans pouvoir l’ouvrir dans le navigateur d’origine. Il lit les liens encore présents dans le fichier et ne peut pas récupérer les entrées déjà supprimées de cette copie.

Dans Chrome, ouvrez `chrome://version`. Dans Edge, ouvrez `edge://version`. Repérez le chemin du profil et ouvrez ce dossier dans votre gestionnaire de fichiers. Dans un profil copié, cherchez dans `Default` ou dans un dossier tel que `Profile 1`.

Copiez `Bookmarks` ou `Bookmarks.bak` dans un dossier séparé avant de travailler dessus. Le premier fichier peut ne pas avoir d’extension. Si les deux existent, comparez leurs aperçus et leurs nombres de favoris. La sauvegarde peut contenir d’autres liens.

## Importer le fichier HTML

Choisissez une copie, vérifiez l’aperçu et téléchargez `bookmarks.html`. Dans le gestionnaire de favoris du navigateur de destination, choisissez l’option d’importation depuis un fichier HTML. Une double importation peut créer des doublons.

Par exemple, un lien dans Lecture → Standards du Web reste dans ces dossiers imbriqués. L’export conserve les liens répétés dans l’ordre du fichier. Il ignore les bookmarklets, fichiers locaux, pages du navigateur et URL contenant des identifiants. Vérifiez les liens privés avant de partager le HTML.

Si vous avez déjà un export HTML, utilisez [Favoris vers CSV](../bookmarks-to-csv-converter/) pour le consulter dans un tableur. Pour créer des favoris à partir d’une liste d’URL, utilisez le [générateur HTML de favoris](../bookmarks-html-generator/).

## Supprimer les marque-pages en double

Exportez les marque-pages en HTML depuis le gestionnaire de Chrome, le menu Favoris d’Edge ou la bibliothèque de Firefox. Conservez cet export comme sauvegarde. Ouvrez-le ici pour comparer les URL répétées et vérifier titres et dossiers avant de télécharger un nouveau fichier.

Par défaut, la première copie de chaque dossier reste en place. Si vous avez enregistré deux fois la même URL dans **Lecture** et une fois dans **Travail**, le résultat en conserve une dans chaque dossier. La comparaison entre tous les dossiers ne garde qu’une copie. Première et dernière désignent l’ordre du fichier, quelle que soit la date d’ajout.

## Quelles URL sont considérées comme des doublons ?

L’outil compare l’adresse complète après décodage des entités HTML et suppression des espaces autour. Des titres différents peuvent pointer vers la même URL. Les différences de casse, protocole, barre finale, paramètres de requête ou fragments gardent les liens séparés. Par exemple, `https://example.org/guide#setup` et `https://example.org/guide#faq` restent distincts.

Seuls les marque-pages HTTP et HTTPS sans identifiants intégrés sont pris en charge. Le nouveau fichier conserve l’imbrication des dossiers, l’ordre des liens, les titres et les dates d’ajout valides. Bookmarklets, fichiers locaux, icônes, étiquettes, descriptions et séparateurs sont exclus. Vérifiez le nombre de liens exclus avant d’utiliser le résultat.

## Importer le HTML nettoyé

Utilisez l’option du navigateur pour importer des marque-pages depuis un fichier HTML. L’import les ajoute généralement aux marque-pages existants. Testez dans un profil séparé avant de modifier votre collection principale. L’outil ne peut ni modifier ni supprimer les marque-pages du navigateur.

Pour les consulter dans un tableur, utilisez [Marque-pages vers CSV](../bookmarks-to-csv-converter/). Pour transformer une liste d’adresses web en fichier d’import, utilisez le [générateur HTML de marque-pages](../bookmarks-html-generator/).

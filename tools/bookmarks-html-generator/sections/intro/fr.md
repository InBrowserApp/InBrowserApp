## Transformer une liste d’URL en favoris de navigateur

Collez une adresse Web complète par ligne ou ouvrez un fichier TXT, CSV ou TSV en UTF-8. Dans une liste simple, chaque URL sert de titre au favori. Pour nommer les liens et les classer dans des dossiers, copiez un tableau Excel ou Google Sheets avec sa ligne d’en-tête.

### Convertir un CSV en favoris avec des dossiers

Utilisez les noms de colonnes `URL`, `Title` et `Folder` dans l’ordre de votre choix. Seule `URL` est obligatoire. Séparez les colonnes par des virgules, des points-virgules ou des tabulations. Dans un fichier séparé par des virgules, entourez de guillemets doubles tout titre contenant une virgule.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Cela crée un dossier Work contenant News et un sous-dossier Reading pour le guide. Séparez les noms de dossiers par `/`, jusqu’à 20 niveaux. Laissez le dossier vide pour un favori à la racine. Les chemins identiques partagent un dossier. Les URL répétées sont conservées pour qu’une même ressource puisse figurer dans plusieurs dossiers.

### Importer le fichier HTML téléchargé

Vérifiez les lignes ignorées avant de télécharger `bookmarks.html`. Seules les URL HTTP et HTTPS complètes sans identifiants intégrés sont acceptées. L’aperçu affiche jusqu’à 50 favoris. Le fichier téléchargé contient tous les favoris acceptés au format Netscape Bookmarks HTML.

Sur ordinateur, ouvrez le gestionnaire de favoris de Chrome ou Edge et choisissez l’importation depuis un fichier HTML. Dans Firefox, ouvrez « Organiser les marque-pages… », puis « Importation et sauvegarde » et « Importer des marque-pages au format HTML ». Un nouvel import peut créer des doublons.

Pour recueillir des adresses dans des notes, [extrayez les URL du texte](/fr/tools/url-extractor/). Pour vérifier un tableau avant l’import, ouvrez l’[éditeur CSV](/fr/tools/csv-editor/).

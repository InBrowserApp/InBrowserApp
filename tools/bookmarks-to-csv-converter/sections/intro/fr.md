## Comment exporter les favoris vers un tableur ?

Dans Chrome, ouvrez le gestionnaire de favoris et choisissez **Exporter les favoris** dans son menu. Dans Edge, ouvrez les favoris et sélectionnez **Exporter les favoris**. Dans la bibliothèque de Firefox, ouvrez « Importation et sauvegarde » et choisissez **Exporter des marque-pages au format HTML**. Les sauvegardes JSON de Firefox ne conviennent pas.

Déposez le fichier HTML encodé en UTF-8, vérifiez l’aperçu et téléchargez le CSV. Ouvrez-le dans Excel, Numbers ou Google Sheets pour trier par dossier ou repérer les URL en double. Le navigateur lit le fichier localement sans consulter les pages ni charger leurs icônes. Vérifiez que le CSV ne révèle aucun lien privé avant de le partager.

## Que contient le CSV ?

Chaque favori web occupe une ligne dans l’ordre d’origine. Les colonnes sont `URL`, `Title`, `Folder` et `AddedUTC`. Par exemple, le dossier Standards placé dans Work donne le chemin `Work/Standards`. Pour un favori à la racine, le dossier reste vide. Les adresses en double sont conservées même si les titres sont identiques.

Dans un nom de dossier, `/` devient `~1` et `~` devient `~0`. Le générateur de favoris rétablit ces caractères grâce à la colonne supplémentaire `FolderEncoding`.

La valeur `ADD_DATE` est lue en secondes Unix et convertie en date et heure UTC. Les dates manquantes restent vides. Une apostrophe précède les titres et chemins que le tableur pourrait interpréter comme des formules.

## Quels éléments sont ignorés ?

Seuls les liens HTTP et HTTPS sans identifiants intégrés sont acceptés. Les marque-pages exécutant un script, les fichiers locaux et les pages de paramètres sont ignorés. Les dossiers vides et séparateurs ne créent aucune ligne. Le fichier est limité à 20 Mio. La répétition de longs chemins peut aussi dépasser la limite de sortie.

Après modification, utilisez le [générateur de favoris HTML](/fr/tools/bookmarks-html-generator/) pour créer un fichier à importer. Pour une page web ordinaire, utilisez [l’extracteur de liens HTML](/fr/tools/html-link-extractor/).

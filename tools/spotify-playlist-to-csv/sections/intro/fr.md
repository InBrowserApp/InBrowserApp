## Comment exporter des playlists Spotify en CSV

Connectez-vous à Spotify et ouvrez les paramètres de confidentialité de votre compte. Sous **Télécharger vos données**, demandez les **Données de compte**. Une fois le téléchargement prêt, ouvrez le ZIP ici. Si vous l’avez déjà décompressé, sélectionnez ensemble tous les fichiers de playlists du même téléchargement, comme `Playlist1.json` et `Playlist2.json`. Ni l’URL d’une playlist publique ni un fichier d’historique d’écoute ne contiennent les données requises.

Choisissez toutes les playlists ou une seule, puis téléchargez le CSV. Le fichier reprend les métadonnées au moment de l’export. Il ne contient pas d’audio et ne modifie rien dans Spotify. Vos fichiers sont traités dans votre navigateur. Vérifiez les noms des playlists et les titres avant de partager la feuille de calcul.

## Comment le tableau conserve l’ordre des playlists

Chaque élément occupe une ligne, y compris les morceaux répétés. Si un morceau apparaît en première et en quatrième position, le CSV conserve les deux positions. Pour rétablir l’ordre d’origine après un tri, triez par ordre numérique croissant sur `playlist_number`, puis sur `position`. Le numéro de playlist distingue les playlists de même nom au sein de cette conversion.

Le fichier contient les titres, les artistes ou les émissions de podcast, les albums, les dates d’ajout et les URI Spotify disponibles. Les anciens exports et les morceaux locaux peuvent contenir moins de détails. Les champs manquants restent vides. Un élément non reconnu garde sa position avec le type `unknown`. Les playlists vides ne génèrent aucune ligne. Pour voir ce que vous avez écouté, [convertissez votre historique d’écoute Spotify en CSV](/fr/tools/spotify-history-to-csv/).

## Ouvrir le fichier dans Excel ou Google Sheets

Si les colonnes ne se séparent pas automatiquement, importez le fichier en UTF-8 avec la virgule comme séparateur. Une apostrophe protège le texte qui pourrait être exécuté comme une formule. Pour compter les apparitions d’un morceau dans l’ensemble des playlists, regroupez les lignes par `spotify_uri` et excluez les valeurs vides. Utilisez le [convertisseur CSV vers XLSX](/fr/tools/csv-to-xlsx-converter/) pour enregistrer un classeur.

## Trouver une sauvegarde de marque-pages Firefox

Ouvrez `about:support` dans Firefox et repérez le dossier du profil. Ouvrez `bookmarkbackups` et copiez un fichier `.jsonlz4` daté d’avant la disparition des marque-pages. Vous pouvez aussi utiliser une sauvegarde manuelle `.json` de la bibliothèque. Un fichier de récupération de session contient des onglets et ne peut pas être utilisé ici.

## Importer le HTML sans restaurer toute la sauvegarde

Choisissez la sauvegarde, vérifiez l’aperçu et téléchargez le fichier HTML. Dans Firefox, ouvrez Organiser les marque-pages, puis Importation et sauvegarde et Importer des marque-pages au format HTML. [Importer du HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) ajoute des marque-pages et peut créer des doublons. [Restaurer une sauvegarde](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) remplace les marque-pages existants.

## Contenu du HTML

L’aperçu affiche jusqu’à 20 marque-pages. Le fichier HTML reprend les titres et les dates d’ajout valides.

Le convertisseur conserve les liens HTTP et HTTPS, l’ordre des dossiers et les doublons. Il ignore les requêtes internes et les liens contenant des identifiants. Les étiquettes, icônes et séparateurs ne sont pas transférés. La conversion se fait dans ce navigateur. Les URL peuvent contenir des informations privées : conservez les deux fichiers en lieu sûr.

Utilisez le [convertisseur de marque-pages en CSV](../bookmarks-to-csv-converter/) pour examiner les liens dans un tableur. Pour les profils Chromium, utilisez le [convertisseur Chrome et Edge](../chrome-bookmarks-to-html-converter/).

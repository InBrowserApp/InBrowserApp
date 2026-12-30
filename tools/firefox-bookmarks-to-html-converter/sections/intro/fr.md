## Trouver une sauvegarde de marque-pages Firefox

Si vous avez encore le profil Firefox, ouvrez `about:support`, puis le dossier du profil. Dans `bookmarkbackups`, cherchez un fichier tel que `bookmarks-2026-04-15_120_example.jsonlz4` et copiez-le avant de commencer. Une sauvegarde manuelle `.json` convient aussi. Un fichier de session comme `recovery.jsonlz4` contient des onglets et ne convient pas.

## Convertir et importer

Choisissez ou déposez la sauvegarde, vérifiez le nombre et l’aperçu, puis téléchargez le HTML. L’aperçu montre jusqu’à 20 liens ; tous les liens pris en charge, les doublons et la hiérarchie des dossiers sont inclus.

Dans Firefox, ouvrez **Organiser les marque-pages → Importation et sauvegarde → Importer des marque-pages au format HTML**. L’[importation HTML](https://support.mozilla.org/fr/kb/import-bookmarks-html-file) ajoute les marque-pages ; [Restaurer](https://support.mozilla.org/fr/kb/restore-bookmarks-from-backup-or-move-them) remplace la collection actuelle. Deux importations peuvent créer des doublons. Chrome et Edge peuvent aussi importer le HTML.

## Contenu et confidentialité

L’ordre des dossiers, les titres, les adresses HTTP et HTTPS et les dates de création valides sont conservés. Les séparateurs, recherches internes, autres schémas d’URL et liens contenant des identifiants sont ignorés ; les étiquettes, mots-clés et icônes sont omis. Le traitement est local. Gardez les deux fichiers privés : les adresses peuvent contenir des données personnelles ou des jetons d’accès.

Pour un tableur, utilisez [Marque-pages vers CSV](../bookmarks-to-csv-converter/) avec le HTML téléchargé. Pour un fichier de profil Chromium `Bookmarks` ou `Bookmarks.bak`, utilisez [Marque-pages Chrome vers HTML](../chrome-bookmarks-to-html-converter/).

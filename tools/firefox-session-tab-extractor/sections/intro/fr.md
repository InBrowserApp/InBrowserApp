## Trouver la sauvegarde de votre session Firefox

Si Firefox démarre sans vos onglets, essayez d’abord **Historique → Restaurer la session précédente**. Si vous avez une sauvegarde et souhaitez conserver vos fenêtres actuelles, vous pouvez extraire les adresses enregistrées sous forme de marque-pages. L’outil lit le fichier choisi sans modifier votre profil Firefox.

Sur ordinateur, saisissez `about:support` dans Firefox et ouvrez le dossier de profil. Dans `sessionstore-backups`, cherchez des fichiers tels que `recovery.jsonlz4`, `recovery.baklz4` et `previous.jsonlz4`. Lorsque Firefox est fermé, le dossier de profil peut aussi contenir `sessionstore.jsonlz4`. Copiez les fichiers en lieu sûr avant de relancer Firefox, car les sessions plus récentes peuvent écraser les sauvegardes.

## Quels onglets sont récupérés ?

Choisissez une copie de sauvegarde ou une session Firefox au format JSON non compressé. L’aperçu affiche jusqu’à 20 onglets. Chaque fenêtre enregistrée reçoit un dossier numéroté, par exemple `Firefox 1`. Si vous avez visité A, B et C dans un onglet avant de revenir à B, seule la page B apparaît. Deux onglets affichant B donnent deux marque-pages.

L’export conserve les liens HTTP et HTTPS dans l’ordre des onglets. Il ignore les pages internes, les fichiers locaux et les URL contenant des identifiants de connexion. Les onglets fermés, les fenêtres fermées ou privées et le reste de l’historique de chaque onglet sont exclus. Le fichier HTML ne peut pas rétablir les connexions aux sites, les formulaires ni les groupes d’onglets.

## Ouvrir les pages récupérées

Téléchargez `bookmarks.html`. Dans Firefox, choisissez **Organiser les marque-pages → Importation et sauvegarde → Importer des marque-pages au format HTML…**. L’importation ajoute des marque-pages. Une seconde importation crée des doublons. Gardez la sauvegarde et le fichier HTML confidentiels, car les titres et les URL peuvent contenir des données personnelles.

Un fichier provenant de `bookmarkbackups` contient les marque-pages enregistrés plutôt que les onglets ouverts. Pour ce fichier, utilisez le [convertisseur de marque-pages Firefox en HTML](/fr/tools/firefox-bookmarks-to-html-converter/). Pour consulter les liens récupérés dans un tableur, utilisez le fichier HTML téléchargé pour [convertir les favoris en CSV](/fr/tools/bookmarks-to-csv-converter/).

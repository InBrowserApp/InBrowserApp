## Exporter son historique d’écoute Spotify vers Excel

Demandez vos données dans les paramètres de confidentialité de votre compte Spotify. Les données du compte comprennent l’historique de lecture récent. Pour les lectures plus anciennes, demandez l’« historique de streaming étendu ». Ouvrez ici le ZIP téléchargé ou sélectionnez ensemble les fichiers JSON de l’historique. Recherchez des noms comme `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` et `Streaming_History_Audio_2023-2024_0.json`.

Téléchargez le CSV et ouvrez-le dans Excel ou Google Sheets. Si tout apparaît dans une seule colonne, importez-le en UTF-8 avec une virgule comme séparateur. Chaque lecture a sa propre ligne, y compris les répétitions et les lectures de zéro milliseconde. Utilisez un seul export à la fois pour éviter de compter deux fois les téléchargements qui se chevauchent.

## Que signifie une ligne ?

L’horodatage indique la fin de l’écoute en UTC, à la minute près dans l’export standard. La durée indique le temps réellement écouté, indépendamment de la longueur du titre. Par exemple, `90000` millisecondes correspondent à 90 secondes. Pour comparer les artistes, ne gardez que les lignes où `type` vaut `track` afin d’exclure les podcasts. Dans un tableau croisé dynamique, regroupez les lignes par `artist_or_show`, additionnez les valeurs de `ms_played` et divisez par `3600000` pour obtenir des heures.

## Champs vides et confidentialité

Si une donnée manque ou si son format est incorrect, la cellule reste vide. Les enregistrements sans heure de fin valide ou sans nombre entier non négatif de millisecondes sont ignorés. Le CSV exclut les champs de compte, d’adresse IP, d’appareil et de localisation. Il révèle néanmoins des habitudes d’écoute : vérifiez-le avant de le partager. Une apostrophe protège le texte qu’un tableur pourrait interpréter comme une formule.

Pour les classements et les totaux mensuels, utilisez [Statistiques d’écoute Spotify](../spotify-listening-stats/). Pour enregistrer un classeur Excel, utilisez [Convertisseur CSV / TSV en XLSX](../csv-to-xlsx-converter/).

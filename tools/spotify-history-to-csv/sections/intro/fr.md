## Exporter son historique d’écoute Spotify vers Excel

Demandez vos données dans les paramètres de confidentialité de votre compte Spotify. Les données du compte comprennent l’historique de lecture récent. Pour les lectures plus anciennes, demandez l’« historique de streaming étendu ». Ouvrez ici le ZIP téléchargé ou sélectionnez ensemble les fichiers JSON de l’historique. Recherchez des noms comme `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` et `Streaming_History_Audio_2023-2024_0.json`.

Téléchargez le CSV et ouvrez-le dans Excel ou Google Sheets. Si tout apparaît dans une seule colonne, importez-le en UTF-8 avec une virgule comme séparateur. Chaque lecture a sa propre ligne, y compris les répétitions et les lectures de zéro milliseconde. Utilisez un seul export à la fois pour éviter de compter deux fois les téléchargements qui se chevauchent.

## Que signifie une ligne ?

L’horodatage indique la fin de la lecture en UTC. L’export standard a une précision à la minute. La durée correspond au temps écouté, pas à la durée totale du titre. Par exemple, `90000` millisecondes font 90 secondes. Pour comparer le temps d’écoute par artiste, additionnez les millisecondes dans un tableau croisé dynamique et divisez par `3600000` pour obtenir des heures.

## Champs vides et confidentialité

Les cellules vides indiquent que la source ne contenait pas cette information. Les enregistrements sans heure de fin valide ou sans nombre entier non négatif de millisecondes sont ignorés. Le CSV exclut les champs de compte, d’adresse IP, d’appareil et de localisation. Il révèle néanmoins des habitudes d’écoute : vérifiez-le avant de le partager. Une apostrophe protège le texte qu’un tableur pourrait interpréter comme une formule.

Pour les classements et les totaux mensuels, utilisez [Statistiques d’écoute Spotify](../spotify-listening-stats/). Pour enregistrer un classeur Excel, utilisez [Convertisseur CSV / TSV en XLSX](../csv-to-xlsx-converter/).

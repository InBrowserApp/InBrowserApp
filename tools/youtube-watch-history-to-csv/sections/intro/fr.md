## Exporter l’historique YouTube vers Excel

Dans Google Takeout, sélectionnez YouTube et YouTube Music et incluez l’historique. Choisissez JSON pour obtenir des horodatages plus faciles à trier. Téléchargez et décompressez l’archive. Dans le dossier de l’historique, choisissez `watch-history.json` ou `watch-history.html`. Le nom peut être traduit. Utilisez l’historique des vidéos regardées, pas celui des recherches.

Vérifiez l’aperçu puis téléchargez le CSV. Importez-le dans Excel en UTF-8 avec la virgule comme séparateur. Définissez les colonnes d’identifiant et d’heure comme texte pour conserver les valeurs d’origine. Pour obtenir un classeur Excel, utilisez [CSV vers XLSX](../csv-to-xlsx-converter/).

## Que représente chaque ligne ?

Chaque entrée comportant un lien vidéo YouTube reconnu produit une ligne dans l’ordre du fichier. Une vidéo regardée trois fois donne trois lignes. Regroupez par `video_id` pour compter les vues répétées ou par `channel` pour repérer les chaînes les plus fréquentes. Une entrée ne précise pas la durée de visionnage.

- `watched_at` conserve l’heure exportée. JSON comprend généralement un horodatage UTC. HTML peut afficher une date locale et un fuseau horaire.
- `video` conserve le titre lié en HTML ou le texte d’activité enregistré en JSON, qui peut inclure un mot comme « Regardé ». `video_url` conserve le lien.
- `channel` et `channel_url` restent vides s’ils manquent. Les entrées sans lien vidéo utilisable, dont certaines vidéos supprimées, sont ignorées.

## Avant de partager le CSV

Le convertisseur fonctionne localement et n’ouvre jamais les liens. Il préfixe les formules de tableur possibles par une apostrophe (`video_id = '-abcdefghij`). Les titres et liens peuvent toujours révéler des centres d’intérêt privés. Vérifiez le fichier dans l’[éditeur CSV](../csv-editor/) avant de le partager.

## Comment exporter des SMS Android vers un tableur ?

Sélectionnez la **sauvegarde XML des messages** créée par SMS Backup & Restore de SyncTech. Décompressez d’abord les archives ZIP. Les journaux d’appels, bases de données du téléphone et captures d’écran ont d’autres formats. La lecture locale accepte un fichier XML UTF-8 de 64 Mio et 100 000 messages au maximum.

Vérifiez l’aperçu puis téléchargez le CSV. À l’importation, choisissez UTF-8 et la virgule comme séparateur. Définissez les colonnes de numéros et d’horodatages au format **texte** pour conserver les zéros initiaux, le signe plus et les nombres longs. Vous pouvez aussi utiliser l’[éditeur CSV](/fr/tools/csv-editor/).

## Que contient chaque ligne ?

La conversion suit la [documentation XML de SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Chaque SMS ou MMS occupe une ligne dans l’ordre du fichier. Les doublons sont conservés.

- `date_ms` conserve l’horodatage d’origine en millisecondes. Par exemple, `1704067200000` donne `2024-01-01T00:00:00.000Z` dans `date_utc`.
- `kind` distingue les SMS des MMS. La colonne `box` reprend les codes Android, dont 1 pour les messages reçus, 2 pour les envois et 3 pour les brouillons. Dans `read`, 1 signifie lu et 0 non lu.
- `address` et `contact_name` proviennent de la sauvegarde. Des noms peuvent manquer. Pour les MMS de groupe, consultez les colonnes distinctes de l’expéditeur et des destinataires. L’ordre des noms peut différer de celui des adresses.

## Pourquoi certains MMS sont-ils sans texte ?

Les parties en texte brut sont séparées par des sauts de ligne. Un MMS contenant uniquement une photo garde sa ligne avec un corps vide. Les médias et les données de présentation sont exclus. Pour réduire la taille du fichier, créez une sauvegarde sans médias ou avec moins de conversations.

Le traitement reste dans votre navigateur. Une apostrophe protège les cellules susceptibles d’être interprétées comme des formules. Gardez le XML pour la restauration et protégez le CSV comme vos messages.

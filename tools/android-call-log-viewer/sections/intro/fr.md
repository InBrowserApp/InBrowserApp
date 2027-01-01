## Comment consulter une sauvegarde de l’historique des appels Android

Dans **SMS Backup & Restore** de SyncTech, incluez le journal d’appels lors de la sauvegarde. Copiez son fichier XML sur cet appareil et ouvrez-le ici. Si vous avez une archive ZIP, décompressez-la d’abord. Choisissez un fichier XML en UTF-8 de 32 MiB maximum contenant au plus 100000 appels. Pour le fichier distinct des messages, utilisez le [convertisseur de sauvegarde SMS en CSV](/fr/tools/sms-backup-to-csv-converter/).

## Retrouver les appels manqués ou le temps total passé au téléphone

Les appels les plus récents apparaissent en premier. Recherchez un nom de contact ou un numéro de téléphone et choisissez un type d’appel. Par exemple, sélectionnez « Manqués » pour retrouver les appels d’un numéro auxquels vous n’avez pas répondu. Les appels refusés et les appels bloqués sont classés séparément. Dans une ancienne sauvegarde, un numéro masqué peut laisser un champ vide ou apparaître sous forme de code négatif.

Le nombre d’appels et la durée totale tiennent compte de tous les résultats, y compris les doublons. Les durées sont indiquées en heures, minutes et secondes. Deux appels sortants de 90 et 45 secondes totalisent `00:02:15`. Le calcul utilise les durées enregistrées sans appliquer les règles de facturation de votre opérateur. Les heures sont en UTC, la date peut donc différer de celle indiquée sur votre téléphone.

## Exporter le journal d’appels vers un tableur

Téléchargez la liste filtrée au format CSV encodé en UTF-8. Chaque ligne contient la date et l’heure en UTC, l’horodatage Unix d’origine en millisecondes, le numéro, le nom du contact, le type d’appel et son code, la durée en secondes et, si disponible, le code de présentation du numéro de l’appelant. Les identifiants de carte SIM et les chiffres composés après le numéro sont exclus. Consultez les [définitions des champs XML de SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) pour connaître les champs d’origine.

Importez les numéros de téléphone comme texte pour conserver les zéros initiaux. Une apostrophe protège les cellules susceptibles d’être interprétées comme des formules, notamment les numéros commençant par le signe plus. Le traitement s’effectue dans ce navigateur. Gardez le fichier téléchargé confidentiel ou [masquez les données des colonnes sensibles](/fr/tools/csv-column-redactor/) avant de le partager.

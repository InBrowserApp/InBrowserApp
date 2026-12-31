## Comment exporter vos abonnements YouTube vers un lecteur RSS ?

Dans Google Takeout, sélectionnez YouTube et YouTube Music. Dans la liste des données incluses, choisissez les abonnements. Créez l’exportation, téléchargez l’archive et décompressez-la. Ouvrez ici le fichier `subscriptions.csv` du dossier principal. Les noms des fichiers et des dossiers peuvent varier selon la langue de votre compte.

Utilisez le CSV d’origine avec les colonnes identifiant, URL et titre de la chaîne, dans cet ordre. L’outil lit le fichier extrait dans votre navigateur. Il ne se connecte pas à votre compte, ne transmet pas votre liste et ne consulte pas les pages des chaînes.

## Sélectionner les chaînes et télécharger le fichier OPML

Toutes les chaînes valides sont sélectionnées au départ. Recherchez une chaîne par nom ou identifiant et décochez celles que vous souhaitez exclure. Pour n’en exporter que quelques-unes, effacez la recherche, désélectionnez tous les résultats puis cochez les chaînes voulues. La sélection est conservée quand vous modifiez la recherche.

Téléchargez le fichier OPML et utilisez la fonction d’importation de votre lecteur RSS. Les flux sont regroupés dans un dossier YouTube. Utilisez l’[éditeur OPML](../opml-editor/) pour les renommer ou les réorganiser. Si votre lecteur accepte les URL de flux individuelles, copiez les adresses sélectionnées, une par ligne.

## Que deviennent les doublons et les chaînes manquantes ?

Chaque identifiant de chaîne unique donne une URL de flux au format `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Le convertisseur conserve la première occurrence de chaque identifiant, remplace les titres vides par l’identifiant et ignore les lignes sans identifiant valide. Il ne vérifie pas si la chaîne est toujours disponible.

Un fichier OPML répertorie les abonnements. Il ne contient aucune vidéo et ne modifie pas votre compte YouTube. Pour travailler sur les vidéos déjà vues, utilisez le [convertisseur d’historique de visionnage YouTube en CSV](../youtube-watch-history-to-csv/).

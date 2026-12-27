## Télécharger votre historique Netflix

Ouvrez votre compte Netflix dans un navigateur. Sous Profils, choisissez le profil à analyser puis ouvrez l’historique de visionnage. Descendez et sélectionnez Tout télécharger. Suivez les [instructions Netflix](https://help.netflix.com/fr/node/101917) si les libellés diffèrent. Ouvrez ici le CSV obtenu, généralement `NetflixViewingHistory.csv`. Aucune connexion au compte n’est nécessaire.

Utilisez le fichier d’un seul profil avec un en-tête, un titre et une date dans cet ordre. L’export complet des données du compte nommé `ViewingActivity.csv` a une autre structure. Ouvrez un fichier à la fois. L’analyse est locale et effacer le rapport le retire de la page.

## Explorer votre année de visionnage

Comparez les nombres annuels ou choisissez une année pour voir les mois. Développez une date active pour voir jusqu’à dix entrées de ce jour. Le résumé inclut jusqu’à cinq dates les plus actives et place la plus récente en premier en cas d’égalité. La copie du résumé omet les titres.

Trois épisodes le vendredi et un film le samedi donnent quatre entrées, deux jours actifs et une série de deux jours. Une ligne répétée ajoute une entrée sans ajouter de titre ni de jour. Les titres sont comparés intégralement après suppression des espaces extérieurs. Le fichier ne contient aucune durée et ne peut indiquer les heures regardées ni si un film a été terminé.

## Dates et séries

La plus longue série compte les jours calendaires consécutifs avec au moins une entrée. Elle peut traverser le Nouvel An si toutes les années sont sélectionnées. Choisir une année limite la série à celle-ci.

Si `03/04/24` peut signifier le 4 mars ou le 3 avril et que le reste du fichier ne permet pas de trancher, choisissez mois ou jour en premier. Les années à deux chiffres sont interprétées comme 2000–2099. Pour les exports modifiés, utilisez le [convertisseur de format de date](/fr/tools/date-format-converter/) et l’[éditeur CSV](/fr/tools/csv-editor/) pour examiner les colonnes.

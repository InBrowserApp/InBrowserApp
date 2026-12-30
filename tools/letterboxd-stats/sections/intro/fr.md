## Consulter vos statistiques Letterboxd

Exportez vos données depuis les [paramètres de données de Letterboxd](https://letterboxd.com/settings/data/). Décompressez le ZIP et choisissez `diary.csv` dans le dossier principal. Le fichier reste dans votre navigateur. Chargez l’exemple pour essayer les graphiques sans compte.

Sélectionnez une année pour afficher les douze mois, même ceux sans visionnage. Vous pouvez copier le résumé dans votre carnet de cinéma. Il contient les décomptes et les notes, sans les titres ni les mots-clés.

## Qu’est-ce qui compte comme un visionnage ?

Chaque entrée compte une fois. Deux films enregistrés le samedi donnent deux visionnages sur une journée. Si vous revoyez l’un des films le dimanche et l’enregistrez, le total passe à trois visionnages sur deux jours. Seules les lignes où `Rewatch` indique `Yes` comptent comme revisionnages.

Les graphiques utilisent `Watched Date` au format `YYYY-MM-DD`. Si un tableur a remplacé les dates par des valeurs comme `03/04/21`, indiquez si le jour ou le mois vient en premier. Les années à deux chiffres correspondent à la période 2000–2099. En cas de doute, rouvrez le CSV d’origine du ZIP. Un film vu le 31 décembre et enregistré le 2 janvier compte pour décembre. `Date` indique la date de saisie et `Year` l’année de sortie du film. Une entrée sans date de visionnage valide s’ajoute au total des visionnages sans ajouter de jour.

## Calcul de la note moyenne

Seules les notes de ½ à 5 étoiles par paliers d’une demi-étoile comptent. Avec 4 étoiles, 3½ étoiles et un visionnage sans note, la moyenne des deux notes est de 3,75. La répartition indique combien de fois vous avez donné chaque note.

`watched.csv` et `ratings.csv` ne reprennent pas le même historique que le journal. Pour un export de votre activité Netflix, utilisez [Statistiques de visionnage Netflix](../netflix-viewing-stats/).

## Ajouter des horodatages à une trace GPX

Une trace dessinée dans un éditeur de carte peut contenir des positions sans horaires. Pour prévisualiser un trajet dans une application de lecture, ouvrez le GPX, définissez le départ en UTC et saisissez une vitesse moyenne ou une durée totale. Vérifiez l’arrivée estimée et téléchargez le nouveau fichier. Les horodatages sont simulés et ne peuvent pas reconstituer un trajet enregistré.

Par exemple, une trace de 6 km à 12 km/h prend 30 minutes. Avec un départ à 09:00 UTC, un point à 2 km est atteint à 09:10 et l’arrivée à 09:30. Saisir 30 minutes donne les mêmes horaires.

## Comment les horaires sont-ils répartis ?

Chaque point reçoit une part du temps écoulé proportionnelle à la distance parcourue jusque-là. La distance suit l’arc de grand cercle entre les points consécutifs, sans tenir compte de l’altitude. Des points proches reçoivent des intervalles plus courts. Des positions identiques peuvent partager un horodatage et les horaires sont arrondis à la milliseconde.

Les traces et segments suivent l’ordre du fichier. Un nouveau segment commence à la fin du précédent, sans distance ajoutée entre les deux. L’estimation ne comprend ni arrêts ni changements de vitesse.

## Qu’est-ce qui change dans le fichier ?

Le téléchargement ajoute ou remplace l’heure de chaque point de trace (`trkpt`). Il conserve altitudes, extensions, itinéraires et points de cheminement. L’original reste sur votre appareil. La copie contient toujours des données de localisation. Pour supprimer des sections privées, utilisez l’[outil de découpe GPX](../gpx-track-trimmer/).

Si la trace a déjà des intervalles précis mais que l’horloge était incorrecte, utilisez le [décaleur d’horaires GPX](../gpx-time-shifter/) pour conserver ces intervalles.

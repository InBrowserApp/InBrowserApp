## Comment modifier du GeoJSON sur la carte

Ouvrez un fichier GeoJSON ou JSON et sélectionnez une entité. Pour déplacer un sommet, faites glisser sa poignée sur la carte ou saisissez sa longitude et sa latitude. Sélectionnez une partie ou un anneau pour modifier une géométrie en plusieurs parties ou un trou dans un polygone. Insérez un sommet entre deux sommets voisins ou supprimez-en un si la géométrie conserve assez de sommets pour rester valide. Vous pouvez annuler et rétablir les modifications terminées.

## Comment dessiner un point, une ligne ou un polygone

Partez d’une carte vide ou ajoutez une entité au fichier ouvert. Choisissez la géométrie et cliquez sur la carte pour placer ses sommets. Une ligne nécessite au moins deux sommets et un polygone en nécessite au moins trois. Terminez le dessin pour enregistrer la géométrie. L’anneau du polygone se ferme automatiquement.

## Quelles données sont conservées dans le GeoJSON exporté

Choisissez Télécharger le GeoJSON pour enregistrer une collection d’entités (`FeatureCollection`). Les identifiants et les propriétés restent associés à leurs géométries. Lorsque vous déplacez un sommet, les valeurs de coordonnées supplémentaires, comme l’altitude, sont conservées. Les coordonnées WGS 84 sont ordonnées par longitude, puis latitude. Ouvrez le fichier obtenu dans un SIG ou une application cartographique. Le fichier, la carte et les modifications restent dans votre navigateur.

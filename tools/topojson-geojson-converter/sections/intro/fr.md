## Convertir du TopoJSON en GeoJSON

Ouvrez un fichier `.topojson` ou `.json`. Exportez tous les objets nommés dans une seule collection d’entités GeoJSON (`FeatureCollection`), ou choisissez un objet pour le télécharger séparément. Le convertisseur reconstruit les coordonnées des entités à partir des arcs partagés et applique la transformation enregistrée dans le fichier TopoJSON.

## Convertir du GeoJSON en TopoJSON

Ouvrez une collection d’entités GeoJSON (`FeatureCollection`), une entité (`Feature`) ou une géométrie seule. Le convertisseur crée une topologie TopoJSON contenant un objet nommé et réutilise les arcs le long des limites communes. La précision des coordonnées reste celle de la source. Les propriétés et les identifiants des entités restent associés à leur géométrie. Les tracés qui comportent des valeurs de coordonnées supplémentaires, comme l’altitude, partagent des arcs lorsque leurs coordonnées coïncident sur tout le tracé, y compris ces valeurs.

## Quand utiliser chaque format

TopoJSON représente les formes contiguës à l’aide d’arcs partagés. Ce format est pratique pour les cartes de régions voisines qui partagent des frontières. En GeoJSON, chaque entité a ses propres coordonnées et peut être utilisée dans un éditeur cartographique, un logiciel SIG ou une carte web. Essayez l’exemple pour découvrir des quartiers voisins et un objet distinct contenant des stations.

## Prévisualiser et télécharger le résultat

La carte affiche un aperçu des entités ayant des coordonnées géographiques. Le téléchargement comprend toute la sélection, y compris les entités au-delà de celles affichées. La conversion utilise les coordonnées du fichier et s’effectue directement dans votre navigateur.

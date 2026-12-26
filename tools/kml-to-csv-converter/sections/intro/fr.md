## Comment convertir les coordonnées Google Earth en CSV

Ouvrez un fichier KML ou KMZ et vérifiez les premières lignes. Chaque coordonnée occupe une ligne. Si le fichier contient plusieurs types, choisissez Point pour exporter uniquement les repères ou Trajet pour lister les sommets d’un itinéraire. Téléchargez le CSV et ouvrez-le dans Excel ou un autre tableur. Pour une vérification visuelle, utilisez la [visionneuse KML et KMZ](../kml-viewer/).

KML indique d’abord la longitude. Par exemple, `-122.4,37.8,12` devient latitude `37.8`, longitude `-122.4` et altitude `12` mètres. Une altitude absente reste vide. La valeur est copiée telle qu’enregistrée, sans correction selon le terrain ou le mode d’altitude.

## Pourquoi un repère apparaît-il plusieurs fois ?

Un trajet de dix sommets produit dix lignes. Le CSV conserve le nom et le chemin du dossier avec chaque coordonnée. Les colonnes `placemark`, `part` et `vertex` commencent à 1 pour permettre de retrouver l’ordre initial, même si les noms se répètent. Pour un polygone, l’anneau 0 correspond au contour extérieur et les anneaux 1, 2 et suivants aux trous. La coordonnée de fermeture est conservée si elle existe. Les heures des traces sont associées aux coordonnées selon leur position.

Le CSV UTF-8 utilise des virgules et des noms de colonnes anglais fixes. Une apostrophe précède tout texte susceptible de déclencher une formule de tableur. Les coordonnées négatives restent numériques. Pour afficher de nouveau les lignes, ouvrez le CSV dans la [carte de coordonnées](../csv-excel-coordinate-map/).

## Quelles données sont incluses ?

La conversion s’effectue dans votre navigateur. Pour un KMZ, le convertisseur lit le document KML principal, en privilégiant `doc.kml` à la racine de l’archive. Il ne suit pas les liens réseau. Les styles, images, descriptions et attributs personnalisés sont omis. Pour conserver les géométries comme objets cartographiques, essayez [KML vers GeoJSON](../kml-geojson-converter/).

Le document KML principal peut atteindre 8 Mio et contenir jusqu’à 100 000 coordonnées. Les noms, chemins de dossiers et heures répétés sont limités à 8 millions de caractères au total. Pour les cartes plus grandes, exportez séparément les dossiers depuis Google Earth.

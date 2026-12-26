## Transformer des lignes de tableur en repères Google Earth

Ouvrez un CSV ou TSV UTF-8, ou collez des cellules Excel ou Google Sheets. Vérifiez le séparateur, les en-têtes et les champs sélectionnés. Chaque ligne de données non vide devient un repère. Seules les colonnes sélectionnées sont exportées. Le traitement reste dans votre navigateur.

Utilisez les degrés décimaux WGS 84. Les latitudes sud et les longitudes ouest sont négatives. Sans en-têtes, placez la latitude en premier et la longitude en second. Avec des virgules décimales, séparez les colonnes par des tabulations ou points-virgules. Par exemple, une ligne `48.8583,2.2945` devient `2.2945,48.8583` en KML car la longitude vient en premier dans le fichier.

## Noms, descriptions et trajets

Sélectionnez une colonne de nom pour chaque point et une colonne de description pour du texte brut dans sa bulle d’information. L’altitude est facultative et exprimée en mètres au-dessus du niveau de la mer. Une altitude vide place le point au sol.

Choisissez l’option de trajet pour relier au moins deux points dans l’ordre des lignes. La ligne suit le sol et ignore les altitudes des points. Elle ne suit pas les routes. Corrigez la première erreur signalée avant le téléchargement. L’aperçu montre jusqu’à cinq points, tandis que le fichier téléchargé les contient tous.

Ouvrez le fichier enregistré dans Google Earth ou le [lecteur KML](../kml-viewer/). Pour la conversion inverse, utilisez [KML vers CSV](../kml-to-csv-converter/). Pour un appareil GPS, essayez [CSV vers GPX](../csv-to-gpx-converter/).

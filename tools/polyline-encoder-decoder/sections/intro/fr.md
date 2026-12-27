## Décoder un parcours

Choisissez **Décoder** et collez la polyligne encodée brute d’une réponse de calcul d’itinéraire. Copiez les coordonnées obtenues ou vérifiez la forme sur la carte hors ligne. Chaque ligne commence par la latitude, puis la longitude. GeoJSON utilise l’ordre inverse. Si vous avez déjà un parcours GeoJSON, ouvrez-le dans la [visionneuse GeoJSON](../geojson-viewer/).

Par exemple, l’[exemple Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=fr) à cinq décimales donne trois points :

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Dans l’autre sens, choisissez **Encoder** et saisissez une paire par ligne. Séparez les valeurs par une virgule, ou utilisez un point-virgule avec des virgules décimales comme dans `38,5; -120,2`. Les lignes vides sont ignorées. L’ordre des points compte.

## Quelle précision choisir ?

Utilisez **5** pour le format de polyligne encodée standard de Google et **6** pour `polyline6` utilisé par des services comme OSRM. La chaîne ne contient pas ce réglage. Une mauvaise précision peut produire des coordonnées valides dix fois trop petites ou trop grandes. Vérifiez un point connu avant d’utiliser le résultat.

L’encodage arrondit les coordonnées à la précision choisie et enregistre les variations entre les points. Le décodage ne peut pas retrouver les chiffres perdus lors de l’arrondi. La carte relie les points sans rechercher de routes ni envoyer les coordonnées à un serveur cartographique.

## Pourquoi une polyligne ne se décode-t-elle pas ?

Dans une chaîne JSON, une barre oblique inverse apparaît sous la forme `\\`. Analysez d’abord le JSON et collez la valeur réelle avec une seule barre oblique inverse par paire échappée. N’incluez ni guillemets ni valeur encodée pour une URL. Cet outil traite les polylignes bidimensionnelles au format Google, pas HERE Flexible Polyline.

Pour une trace GPX, ajoutez des en-têtes de latitude et de longitude et utilisez le [convertisseur CSV vers GPX](../csv-to-gpx-converter/).

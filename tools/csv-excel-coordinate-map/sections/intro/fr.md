## Comment cartographier des coordonnées CSV ou Excel

Ouvrez un fichier CSV, XLSX ou XLS. Placez les en-têtes dans la première ligne non vide et séparez latitude et longitude en deux colonnes. Si le classeur contient plusieurs feuilles, choisissez celle à utiliser. L’outil reconnaît des en-têtes tels que `latitude` et `longitude`. Si vos en-têtes diffèrent, sélectionnez vous-même les colonnes. Choisissez une colonne d’étiquettes pour afficher un nom lorsque vous consultez un point. Si un fichier CSV ne s’ouvre pas, enregistrez-le au format CSV UTF-8 dans votre tableur, puis réessayez.

## Quelles coordonnées peut-on placer sur la carte ?

Utilisez des latitudes et longitudes WGS 84 en degrés décimaux, par exemple `40.7128` de latitude et `-74.0060` de longitude pour New York. La latitude va de −90 à 90 et la longitude va de −180 à 180. Si votre tableau utilise X et Y, associez X à la longitude et Y à la latitude. Le compteur Lignes ignorées inclut les lignes dont les coordonnées sont manquantes ou invalides. Convertissez d’abord les adresses ou les coordonnées est et nord d’un système projeté.

## Que contient le fichier GeoJSON ?

Téléchargez les points affichés sous forme de collection d’entités GeoJSON (FeatureCollection). Les coordonnées sont enregistrées dans l’ordre longitude, latitude. Chaque point exporté conserve en tant que propriétés les valeurs de sa ligne d’origine. Ouvrez le résultat dans un SIG ou une visionneuse GeoJSON. La carte et le traitement du fichier fonctionnent dans votre navigateur.

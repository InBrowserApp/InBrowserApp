## Comment convertir vos trajets Google Maps en GPX ?

Exportez vos trajets depuis votre téléphone. Sur Android, cherchez « Vos trajets » dans les paramètres de localisation.

**iPhone** · Google Maps → Paramètres → Localisation et confidentialité / Contenu personnel

Le nom des menus varie selon la version. Ouvrez ici le fichier `Timeline.json` ou `location-history.json` obtenu. Le traitement reste local et ne charge aucun fond de carte.

Laissez les dates vides pour convertir tout le fichier ou précisez un début ou une fin, puis appliquez les dates. Les deux jours indiqués sont inclus, en temps universel coordonné (UTC). Vérifiez la période et téléchargez la trace GPX 1.1. Vous pouvez l’ouvrir dans la [visionneuse GPX](/fr/tools/gpx-viewer/) ou [convertir le GPX en CSV](/fr/tools/gpx-to-csv-converter/) pour un tableur.

## Quelles positions et quelles heures sont conservées ?

Le convertisseur lit les points de `timelinePath` dans `semanticSegments` ou dans une liste à la racine du fichier. Certains exports donnent à chaque point des coordonnées comme `35.68°, 139.76°` et un horodatage. D’autres utilisent `geo:35.68,139.76` et le nombre de minutes écoulées depuis le début du segment.

Par exemple, un segment qui commence à `2024-03-01T00:55:00+01:00` débute le 29 février à 23 h 55 UTC. Dix minutes plus tard, il est 0 h 05 UTC le 1er mars. Un filtre limité au 1er mars conserve uniquement le second point.

## Pourquoi la trace présente-t-elle des interruptions ?

Chaque trajet reste séparé. Un point incorrect ou exclu par le filtre interrompt aussi le segment. Les visites, les résumés d’activité et l’ancien fichier Takeout `Records.json` sont exclus. Le convertisseur ne reconstitue ni les positions manquantes ni les routes entre les points.

La trace peut révéler votre domicile ou votre lieu de travail. Avant tout partage, [raccourcissez la trace GPX](/fr/tools/gpx-track-trimmer/) pour retirer les extrémités sensibles.

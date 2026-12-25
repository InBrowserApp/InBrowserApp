## Convertir des coordonnées de feuille de calcul en GPX

Ouvrez un fichier CSV ou TSV UTF-8, ou copiez des cellules depuis Excel ou Google Sheets et collez-les ici. Vérifiez le séparateur, l’option d’en-tête et les colonnes sélectionnées. Chaque ligne non vide devient un point, dans le même ordre. L’aperçu affiche jusqu’à cinq points. Téléchargez le fichier GPX 1.1 complet pour l’importer dans un appareil GPS ou une application cartographique compatible.

Par exemple, utilisez l’en-tête `name,lat,lon,ele` suivi de `Start,48.8583,2.2945,35`. Cela crée un point nommé Start à 48.8583° nord et 2.2945° est, à 35 mètres d’altitude.

## Points de cheminement, itinéraire ou trace ?

- Les **points de cheminement** sont des lieux indépendants, comme des campings ou des repères topographiques.
- Un **itinéraire** fournit à une application de navigation une liste ordonnée d’étapes. L’application choisit comment les relier.
- Une **trace** stocke un segment de positions successives. Utilisez-la pour un parcours enregistré. Le convertisseur n’ajoute ni routes ni points intermédiaires.

## Quel format de coordonnées utiliser ?

Utilisez des degrés décimaux WGS 84. Le sud et l’ouest sont négatifs. Avec une virgule décimale, séparez les colonnes par des tabulations ou des points-virgules. La colonne d’horodatage facultative accepte des valeurs comme `2026-05-01T09:30:00Z`, où Z signifie UTC. Indiquez un décalage si vous connaissez le fuseau horaire local. Les cellules vides d’altitude, de nom et d’heure sont omises.

Vérifiez la première erreur signalée avant l’exportation. L’en-tête compte comme ligne 1. Pour examiner le fichier enregistré, ouvrez-le dans la [visionneuse GPX](/fr/tools/gpx-viewer/). Pour récupérer un tableau à partir d’un enregistrement existant, utilisez [GPX vers CSV](/fr/tools/gpx-to-csv-converter/).

## Comment ouvrir un fichier PMTiles

Sélectionnez ou déposez un fichier local `.pmtiles` pour afficher sa carte. La visionneuse affiche la carte près du centre enregistré dans l’archive ou la cadre sur son emprise. Déplacez la carte et zoomez pour explorer les tuiles. Utilisez **Cadrer sur la couverture** pour revenir à la zone du fichier, ou essayez l’exemple pour voir les couches et les attributs que vous pouvez consulter.

## Ce que vous pouvez voir dans l’aperçu

PMTiles v3 regroupe les tuiles d’une carte dans un seul fichier. Vous pouvez afficher des tuiles raster PNG, JPEG, WebP et AVIF, ou examiner des tuiles vectorielles au format Mapbox Vector Tiles (MVT) et MapLibre Vector Tiles (MLT). La visionneuse affiche les données vectorielles avec un style simple. Affichez ou masquez les couches pour isoler les entités qui vous intéressent, puis sélectionnez une entité pour lire ses attributs.

## Vérifier une archive avant de la publier

Consultez l’emprise enregistrée, le format des tuiles et la plage de zoom pour vérifier la zone et les niveaux de détail. La plage de zoom concerne l’ensemble de l’archive. Si des tuiles ont été exclues à l’export, certaines zones peuvent être vides ou proposer moins de niveaux. Les données de l’archive peuvent être non compressées ou compressées en gzip.

## Lire les tuiles à la demande

La visionneuse lit l’index PMTiles et récupère les tuiles dont elle a besoin à mesure que vous vous déplacez sur la carte. Elle peut les afficher sans charger l’archive entière en mémoire. Votre fichier reste dans votre navigateur et l’aperçu utilise ses tuiles sans télécharger de fond de carte externe.

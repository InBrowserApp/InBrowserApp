## Comment ouvrir un fichier MBTiles

Sélectionnez ou déposez un fichier `.mbtiles`. La visionneuse ouvre l’archive SQLite dans votre navigateur et affiche la carte près du centre enregistré ou la cadre sur l’emprise des tuiles. Déplacez la carte et zoomez pour explorer les tuiles, ou choisissez **Cadrer sur la couverture** pour revenir aux données. Essayez l’exemple pour explorer des couches vectorielles avant d’ouvrir votre fichier.

## Images raster et tuiles vectorielles

Les archives raster contiennent des images prêtes à afficher, par exemple des tuiles PNG, JPEG, WebP ou AVIF. Les archives vectorielles contiennent des tuiles au format Mapbox Vector Tiles (MVT, souvent indiqué PBF). La visionneuse applique un style d’aperçu simple, les couleurs et les libellés peuvent donc différer de ceux de la carte d’origine. Affichez ou masquez les couches vectorielles pour isoler les entités, puis sélectionnez une forme pour consulter ses attributs.

## Vérifier les niveaux de zoom et la couverture

Les détails de l’archive indiquent le format des tuiles, les niveaux de zoom disponibles et l’emprise géographique. Une zone vide peut indiquer que l’archive ne contient pas de tuiles à cet endroit. Recadrez la carte sur la couverture, puis zoomez dans la plage disponible pour retrouver les données. L’emprise et les niveaux de zoom concernent l’ensemble de l’archive, certaines zones peuvent donc proposer moins de niveaux.

## Ouvrir une carte sans l’envoyer en ligne

Votre fichier MBTiles reste dans votre navigateur. La visionneuse lit la base de données SQLite dans un processus en arrière-plan. La mémoire disponible dans le navigateur peut limiter l’ouverture des fichiers très volumineux. L’aperçu utilise les tuiles de votre archive sans télécharger de fond de carte externe.

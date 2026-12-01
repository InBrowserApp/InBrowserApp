## Ouvrir un fichier GeoTIFF

Choisissez un fichier .tif ou .tiff, ou déposez-le dans la visionneuse. Pour découvrir l’outil sans fichier, sélectionnez **Essayer un exemple**. L’exemple est un petit raster d’altitude généré pour la démonstration. L’aperçu et les informations du raster sont traités sur votre appareil. Le fichier n’est jamais envoyé à un serveur.

## Visualiser un raster ou une seule bande

Dans **Affichage**, choisissez l’image en couleurs si elle est disponible, ou sélectionnez une bande. La visionneuse étend les valeurs de chaque bande sur toute la gamme de gris pour faire ressortir les détails. Dans l’aperçu d’une seule bande, les pixels qui correspondent à la valeur NoData du fichier apparaissent transparents. L’aperçu des grands rasters repose sur un échantillonnage. Utilisez le zoom avant pour examiner les détails et sélectionnez **Cadrer sur le raster** pour retrouver l’image entière.

## Exporter un GeoTIFF en PNG

Choisissez l’image en couleurs ou la bande à partager, puis sélectionnez **Télécharger le PNG**. Le fichier contient l’aperçu rendu en entier, quel que soit le niveau de zoom, et conserve les zones transparentes. Les dimensions à côté du bouton correspondent à celles du PNG. Les grands rasters sont échantillonnés pour générer un aperçu dont le côté le plus long mesure au maximum 1 400 pixels. Le PNG contient les pixels affichés. Les valeurs du raster source, le système de coordonnées de référence et le géoréférencement restent dans le fichier GeoTIFF.

## Lire les métadonnées GeoTIFF

Un GeoTIFF contient un raster et des informations sur la position de ses pixels sur Terre. Consultez les dimensions en pixels et le nombre de bandes pour identifier le jeu de données. Le système de coordonnées de référence (SCR) et l’emprise proviennent des métadonnées intégrées au fichier. Les coordonnées de l’emprise sont exprimées dans le système d’origine, par exemple en degrés ou dans des unités de projection comme le mètre. Un TIFF ordinaire peut aussi s’ouvrir comme une image. Les métadonnées spatiales absentes apparaissent comme indisponibles.

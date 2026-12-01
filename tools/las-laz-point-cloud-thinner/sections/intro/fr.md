## Ouvrir un nuage de points LAS ou LAZ

Ouvrez un fichier `.las` ou `.laz` issu d’un relevé LiDAR, d’un vol de drone ou d’un scan 3D. LAZ est la version compressée de LAS. Le nombre de points d’origine s’affiche avant le sous-échantillonnage. Utilisez l’exemple de terrain pour tester les deux méthodes sur le même nuage.

## Choisir comment réduire le nombre de points

**Conserver un point tous les N points** échantillonne les points dans l’ordre du fichier. La valeur 4 conserve le premier point, puis un point tous les quatre points. Cette méthode permet de prévoir la réduction obtenue lorsque vous préparez un nuage plus léger à analyser ou à visualiser.

**Conserver un point par voxel** répartit les points dans une grille tridimensionnelle. Le premier point d’origine de chaque cube occupé est conservé. Des voxels plus grands réduisent davantage le nombre de points dans les zones denses. Saisissez la taille dans l’unité des coordonnées du fichier. Une taille de 1 correspond à un cube d’un mètre de côté si les coordonnées sont en mètres.

## Exporter le nuage sous-échantillonné au format LAS

Comparez le nombre de points conservés et supprimés, puis téléchargez le résultat sous forme de fichier `.las` non compressé. L’export conserve les coordonnées d’origine des points sélectionnés, leur classification, leur intensité, leur couleur lorsqu’elle est disponible et leurs attributs supplémentaires. Il conserve le système de coordonnées de référence du fichier source lorsqu’il est renseigné et recalcule le nombre de points et les limites du nuage. Le fichier LAS obtenu peut être plus volumineux que le fichier LAZ compressé d’origine.

## Fichiers LAS et LAZ pris en charge

L’outil prend en charge les versions LAS 1.0 à 1.4 et les formats de points 0–3 et 6–8. Pour les formats de points avec formes d’onde, utilisez un outil qui prend en charge ces données. Si votre fichier utilise le mode de compatibilité de LASzip, exportez-le d’abord au format de points LAS natif. Le sous-échantillonnage s’effectue sur votre appareil. Les gros nuages prennent plus de temps à traiter. Vous pouvez annuler le traitement et modifier les paramètres d’échantillonnage à tout moment.

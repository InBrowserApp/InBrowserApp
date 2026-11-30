## Compresser un modèle GLB dans le navigateur

Ouvrez ou déposez un fichier `.glb` autonome, choisissez les éléments à compresser et cliquez sur **Compresser le GLB**. Comparez la taille d’origine et la taille après compression, puis téléchargez la version la plus légère. Si les réglages ne réduisent pas la taille, gardez le fichier d’origine. Votre modèle reste sur votre appareil.

**Compresser la géométrie** utilise Meshopt sur les données de sommets et d’indices compatibles. Leur mode de stockage change. Les valeurs d’origine, le nombre de triangles, les matériaux et les données d’animation sont conservés. Si la géométrie est déjà compressée, le gain supplémentaire peut être faible.

## Réduire la taille des textures intégrées

**Convertir les textures de couleur en WebP** peut réduire la taille des textures de couleur PNG et JPEG intégrées. Baissez la **Qualité des textures** pour obtenir un fichier plus léger, ou définissez la **Dimension maximale des textures** pour réduire le côté le plus long tout en conservant les proportions. Les grandes textures représentent souvent une part importante de la taille d’un modèle détaillé.

La conversion en WebP peut modifier les détails de l’image. Les cartes de normales, les autres textures de données et les textures de couleur à masque alpha conservent leur format. Comparez le résultat à la distance et sous l’éclairage prévus.

## Vérifier la compatibilité de la visionneuse

Le résultat indique les extensions de compression ajoutées. Pour ouvrir un glTF 2.0, la visionneuse doit prendre en charge les extensions utilisées dans ce fichier, par exemple `EXT_meshopt_compression` ou `EXT_texture_webp`. Ouvrez le fichier téléchargé dans la [Visionneuse GLB / glTF](/tools/gltf-viewer/) pour vérifier le modèle et ses matériaux avant de le partager.

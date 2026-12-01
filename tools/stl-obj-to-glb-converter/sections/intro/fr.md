## Convertir un STL ou un OBJ en GLB

Choisissez un STL, un OBJ ou un modèle d’exemple. Pour un OBJ texturé, sélectionnez ensemble l’OBJ, sa bibliothèque de matériaux MTL et ses textures en PNG, JPEG ou WebP. Le convertisseur produit un seul fichier glTF 2.0 binaire qui intègre le maillage, les matériaux pris en charge et les images. Faites pivoter le modèle dans l’aperçu pour vérifier le résultat, puis cliquez sur **Télécharger le GLB**. La conversion s’effectue entièrement sur votre appareil.

Le GLB est utile si vous avez besoin d’un seul fichier pour un site web, une présentation ou une visionneuse 3D. Le STL contient généralement des triangles destinés à l’impression 3D. L’OBJ peut aussi contenir des groupes nommés, des coordonnées de texture et des références à des matériaux. Ces éléments sont conservés lorsque les fichiers associés sont disponibles.

## Inclure les matériaux et les textures de l’OBJ

Conservez les noms de fichiers d’origine auxquels l’OBJ et le MTL font référence. Utilisez **Ouvrir un dossier** si les textures sont dans des sous-dossiers ou si plusieurs portent le même nom. Si vous avez déjà ouvert l’OBJ, choisissez **Ajouter des matériaux et des textures** pour inclure le MTL et les images correspondants. Même s’il manque des fichiers, l’OBJ est converti avec les matériaux trouvés.

Le convertisseur conserve les couleurs diffuses, l’opacité et les textures de couleur de base prises en charge. Les réglages complexes des anciens shaders peuvent donner un rendu différent dans les visionneuses glTF. Essayez l’OBJ texturé d’exemple pour voir comment le modèle, le fichier de matériaux et l’image sont regroupés dans un seul GLB.

## Ajuster les dimensions et l’orientation du modèle

Le GLB utilise le mètre et l’axe Y comme axe vertical. Le STL et l’OBJ ne définissent pas d’unité de longueur standard pour leurs coordonnées. Dans **Unités source**, choisissez l’unité du logiciel qui a exporté le modèle. Par exemple, un STL de 50 unités de large dessiné en millimètres mesure 0,05 mètre de large dans le GLB. Par défaut, le STL utilise les millimètres avec l’axe Z vers le haut et l’OBJ les mètres avec l’axe Y vers le haut.

Utilisez **Axe vertical** si le modèle source est orienté selon un autre axe. Ouvrez le fichier téléchargé dans la [Visionneuse GLB / glTF](../gltf-viewer/) pour le vérifier séparément. Pour inspecter ou réparer un maillage avant l’impression, utilisez la [Réparation de maillages STL](../stl-mesh-repair/).

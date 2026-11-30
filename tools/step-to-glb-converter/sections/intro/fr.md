## Convertir un fichier STEP ou STP en GLB

Cliquez sur **Ouvrir un fichier** ou déposez un modèle `.step` ou `.stp` dans le convertisseur. La conversion se fait dans votre navigateur et le fichier reste sur votre appareil. Exportez l’assemblage et toutes ses pièces dans un seul fichier STEP. Cliquez sur **Essayer un exemple** pour convertir le support de montage, puis sur **Télécharger le GLB** pour ouvrir le résultat dans la [Visionneuse GLB / glTF](../gltf-viewer/).

## Vérifier l’échelle et l’orientation

Un fichier GLB regroupe une scène 3D dans un seul fichier glTF binaire pour les visionneuses web et d’autres applications. Le GLB utilise le mètre. Une arête de 60 mm dans le modèle STEP mesure donc 0,06 m dans le GLB. Le convertisseur fait correspondre l’axe Z du modèle STEP à l’axe Y vertical de glTF. Les pièces conservent leur position les unes par rapport aux autres.

## Ce que le GLB conserve

Le convertisseur transforme les surfaces CAO prises en charge en maillages triangulaires. Il conserve les pièces dans des maillages distincts et reprend les couleurs prises en charge des corps et des faces. Le maillage donne une approximation des surfaces courbes. Conservez le fichier STEP pour modifier ou mesurer les surfaces CAO d’origine.

Pour examiner le modèle CAO avant la conversion, ouvrez-le dans la [Visionneuse STEP](../step-viewer/). Pour un logiciel de tranchage qui accepte le STL, utilisez le [Convertisseur STEP en STL](../step-to-stl-converter/).

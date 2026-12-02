## Convertir un fichier STEP ou STP en Wavefront OBJ

Cliquez sur **Ouvrir un fichier** ou déposez un modèle `.step` ou `.stp`. Pour convertir un assemblage, exportez-le d’abord dans un seul fichier STEP qui contient toutes ses pièces. Cliquez sur **Essayer un exemple** pour convertir un support de montage, puis téléchargez le fichier `.obj` et ouvrez-le dans la [Visionneuse OBJ](../obj-viewer/) ou votre logiciel de modélisation 3D. Le convertisseur fonctionne localement dans votre navigateur.

## Conserver la position des pièces, l’échelle et les axes

Le format OBJ stocke des coordonnées sans unité. Le convertisseur les exprime en millimètres. Une arête de 60 mm a donc une longueur de 60 dans les coordonnées du fichier OBJ. Choisissez les millimètres à l’importation ou appliquez le facteur d’échelle adapté si votre projet utilise les mètres. La conversion conserve les axes du modèle STEP et la position des pièces. Si votre logiciel vous demande de choisir un axe vertical à l’importation, reprenez celui du modèle source.

## Ce que le fichier OBJ conserve

Le convertisseur transforme les surfaces CAO prises en charge en triangles, enregistre les pièces exportées en tant qu’objets nommés et inclut les normales aux sommets lorsqu’elles sont disponibles. Les triangles donnent une approximation des surfaces courbes. Conservez le fichier STEP pour modifier ou mesurer la géométrie CAO d’origine. Le fichier `.obj` contient la géométrie. Pour conserver les couleurs prises en charge des corps et des faces dans un seul fichier, utilisez le [Convertisseur STEP en GLB](../step-to-glb-converter/).

## Ouvrir un fichier G-code d’impression 3D

Cliquez sur **Ouvrir un fichier G-code** ou déposez un fichier `.gcode`, `.gco` ou `.bgcode` exporté par votre logiciel de tranchage. La visionneuse lit le G-code au format texte standard ou au format binaire de Prusa, directement dans votre navigateur. Cliquez sur **Essayer un exemple** pour découvrir une pièce à gradins et voir comment les trajectoires changent d’une couche à l’autre.

## Examiner les couches et les déplacements à vide

Faites glisser la vue 3D pour la faire pivoter ou choisissez **Vue de dessus** pour examiner l’empreinte de la pièce sur le plateau. Déplacez le curseur **Couche d’impression** pour afficher l’impression jusqu’à la couche choisie. Activez **Couche actuelle uniquement** pour isoler une coupe. Avec la vue de dessus, vous pouvez vérifier que la première couche présente les contours et le remplissage attendus.

Activez **Afficher les déplacements à vide** pour voir où la buse se déplace sans déposer de filament, par exemple entre deux parois séparées ou deux îlots. Masquez ces déplacements pour vous concentrer sur les trajectoires d’extrusion. Cliquez sur **Cadrer l’impression** pour réafficher la pièce en entier après avoir zoomé ou déplacé la vue.

## G-code, BGCODE et fichiers de modèles 3D

Le logiciel de tranchage génère le G-code pour une configuration d’imprimante donnée. Il indique les déplacements de l’outil dans l’ordre d’impression. Un fichier BGCODE contient ces instructions au format binaire. L’aperçu se concentre sur les trajectoires d’extrusion pour vous aider à vérifier le résultat du tranchage avant d’imprimer.

Pour examiner le modèle source avant le tranchage, utilisez la [Visionneuse STL](../stl-viewer/) ou la [Visionneuse 3MF](../3mf-viewer/).

## Réduire le nombre de triangles d’un maillage STL ou OBJ

Ouvrez ou déposez un fichier `.stl` ASCII ou binaire, ou un fichier `.obj` comportant des faces polygonales. Réglez **Triangles à conserver**, puis cliquez sur **Simplifier le maillage**. Un objectif de 20 % revient à demander de conserver environ un cinquième des triangles. Le résultat peut faciliter le partage d’un scan dense ou l’ouverture d’un modèle riche en polygones dans un logiciel de tranchage ou un éditeur.

Le simplificateur fusionne les extrémités d’arêtes dans la limite d’écart de forme autorisée et préserve les bords des surfaces ouvertes. L’objectif sert de repère. Les détails fins, les angles vifs ou les bords ouverts peuvent nécessiter davantage de triangles. Comparez les nombres de triangles après le traitement pour savoir quelle quantité de géométrie a été supprimée.

## Comparer la forme avant de télécharger

Alternez entre **Original** et **Simplifié** pour examiner les deux modèles sous le même angle. Activez **Filaire** pour voir où des triangles ont été supprimés. Faites pivoter le modèle et vérifiez les éléments importants pour votre usage, comme les petits trous, les arêtes ou le contour d’une pièce numérisée.

Enregistrez le résultat au format STL ou OBJ dans le système de coordonnées du fichier d’origine. Le fichier OBJ contient la géométrie des triangles. Les affectations de matériaux, les coordonnées UV et les textures sont omises. Le modèle est traité sur votre appareil. Pour rechercher des trous ou d’autres problèmes de topologie, ouvrez le [Vérificateur de volume et de topologie de maillage](/tools/mesh-inspector/).

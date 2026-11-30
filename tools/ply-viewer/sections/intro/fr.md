## Ouvrir un nuage de points ou un maillage PLY

Ouvrez ou déposez un fichier `.ply` pour l’examiner en 3D. La visionneuse lit les fichiers PLY au format texte ASCII et les deux variantes du format binaire, little-endian et big-endian. Vous pouvez examiner des nuages de points issus de scans et des maillages polygonaux exportés par des logiciels 3D. Le fichier reste sur votre appareil. Essayez l’exemple de terrain coloré pour commencer par un nuage de points.

## Examiner les points, les surfaces et les couleurs

Faites glisser pour faire pivoter le modèle et utilisez la molette ou pincez pour zoomer. Pour un nuage de points, réglez **Taille des points** pour mieux voir les points espacés ou distinguer les points serrés. Ce réglage agit sur l’aperçu à l’écran. Pour un maillage, vous pouvez passer en mode filaire ou mesurer la distance entre deux points de la surface.

Un fichier PLY peut enregistrer une couleur RVB distincte pour chaque point ou sommet du maillage. La visionneuse affiche ces couleurs lorsqu’elles sont présentes. La géométrie PLY standard stocke les coordonnées et peut décrire des faces polygonales qui relient les sommets. La visionneuse découpe ces polygones en triangles pour l’affichage.

## Comprendre les décomptes et les dimensions

**Points** indique le nombre de positions dans un nuage de points. Pour un maillage, **Sommets** indique le nombre de sommets dans le fichier et **Triangles** le nombre de triangles dans le maillage affiché. Les dimensions hors tout sont calculées à partir des coordonnées du fichier. PLY ne définit pas d’unité de longueur standard. Pour interpréter les valeurs, utilisez l’unité du scanner d’origine ou celle choisie à l’exportation.

Pour un maillage enregistré au format STL, utilisez la [Visionneuse STL](../stl-viewer/).

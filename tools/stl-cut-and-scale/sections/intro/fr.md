## Découper un STL pour l’impression 3D

Ouvrez ou déposez un fichier `.stl` ASCII ou binaire. Dans **Découper**, choisissez l’axe X, Y ou Z. Le plan de coupe est perpendiculaire à l’axe choisi. Déplacez le curseur ou saisissez une position dans les coordonnées d’origine du modèle, puis cliquez sur **Découper le modèle**. L’aperçu sépare les deux pièces pour vous permettre d’examiner les nouvelles faces. Téléchargez l’un des côtés au format STL ou enregistrez les deux et importez-les dans votre logiciel de tranchage.

La découpe est utile si le modèle est trop haut pour votre imprimante, si vous souhaitez imprimer des pièces dans différentes orientations ou si vous n’avez besoin que d’une section. La découpe ajoute des faces à l’intersection du plan et du solide. Les pièces exportées conservent leur position d’origine. Vous pouvez donc les réassembler dans un logiciel qui préserve les coordonnées STL à l’importation.

## Redimensionner un STL en pourcentage

Dans **Redimensionner**, saisissez un pourcentage et comparez les dimensions obtenues selon X, Y et Z aux dimensions d’origine. Utilisez 50 % pour diviser toutes les dimensions par deux, ou 200 % pour les doubler. Le redimensionnement préserve les proportions du modèle et prend l’origine du fichier comme référence. Le STL stocke des coordonnées sans unité indiquée. Utilisez donc la même unité de longueur que dans le modèle d’origine ou le logiciel de tranchage.

## Travailler avec un maillage fermé

La découpe par un plan nécessite un solide fermé dont les faces sont orientées de façon cohérente pour que les nouvelles surfaces puissent être refermées. Si le maillage présente des ouvertures ou des faces mal orientées, essayez la [Réparation de maillages STL](/tools/stl-mesh-repair/) et vérifiez le résultat avant de recommencer la découpe. Vous pouvez toujours redimensionner les maillages de surface. Tout le traitement s’effectue dans votre navigateur.

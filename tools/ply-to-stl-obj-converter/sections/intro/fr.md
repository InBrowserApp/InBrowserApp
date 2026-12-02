## Convertir un fichier PLY en STL ou OBJ

Cliquez sur **Ouvrir un fichier PLY** ou déposez un fichier `.ply` ASCII ou binaire. Sélectionnez STL ou OBJ dans **Format de sortie**, puis téléchargez le fichier converti. Cliquez sur **Essayer un exemple** pour convertir une petite rampe composée de faces polygonales. Vous pouvez changer de format de sortie en conservant le même fichier source. La conversion se fait localement dans votre navigateur.

## Choisir le format de sortie selon le modèle

Utilisez le STL pour ouvrir un maillage de surface dans un logiciel de tranchage. Le convertisseur transforme les faces polygonales en triangles et produit un STL binaire. Si vous avez un nuage de points sans faces, choisissez OBJ pour conserver les points et ouvrez le fichier dans une visionneuse OBJ qui prend en charge les données de points. Pour obtenir un maillage imprimable à partir d’un nuage de points, commencez par utiliser un outil de reconstruction de surfaces.

## Que deviennent l’échelle, les normales et les couleurs ?

Les deux formats conservent les axes et les unités des coordonnées du fichier source. Si le PLY utilise des millimètres, choisissez les millimètres à l’importation dans votre autre application. Le STL utilise des coordonnées en simple précision et enregistre les faces et leurs normales. L’OBJ conserve la géométrie de surface et les normales aux sommets présentes dans le PLY. Ces fichiers exportent la géométrie. Pour examiner les couleurs du fichier d’origine, utilisez la [Visionneuse PLY](../ply-viewer/).

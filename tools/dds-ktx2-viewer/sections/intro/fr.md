## Ouvrir une texture DDS ou KTX2

Choisissez **Ouvrir une texture** ou déposez un fichier `.dds` ou `.ktx2` sur la visionneuse. La barre d’outils affiche les dimensions d’origine en pixels et l’encodage de la texture. Choisissez **Essayer un exemple** pour voir une texture comportant des zones transparentes et semi-transparentes. Votre fichier est traité localement dans votre navigateur.

## Vérifier les couleurs et la transparence

**Couleur** affiche l’image de base avec les zones transparentes sur un damier, ce qui permet de repérer facilement un fond ou des contours inattendus sur un sprite de jeu ou une ressource 3D. Choisissez **Alpha** pour afficher uniquement les valeurs d’opacité. Le noir indique les pixels entièrement transparents, le blanc les pixels entièrement opaques et le gris une opacité partielle. Une texture sans transparence apparaît blanche dans cette vue.

## Quels formats DDS et KTX2 puis-je prévisualiser ?

La visionneuse prend en charge les textures DDS 2D standard encodées en DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) ou BGRA8 non compressé. Pour KTX2, elle prend en charge Basis Universal ETC1S, Basis Universal UASTC et RGBA8. DDS (DirectDraw Surface) est couramment utilisé dans les jeux. KTX2 (Khronos Texture 2) sert aux ressources graphiques, notamment aux textures distribuées avec des modèles glTF.

L’aperçu affiche le niveau d’image en pleine résolution. Les cartes cubiques, les tableaux de textures, les textures volumiques et les autres encodages tels que BC7 DDS et HDR KTX2 ne sont pas pris en charge. L’affichage nécessite WebGL 2. Les textures DDS compressées nécessitent également la prise en charge de la compression de textures S3TC par le navigateur.

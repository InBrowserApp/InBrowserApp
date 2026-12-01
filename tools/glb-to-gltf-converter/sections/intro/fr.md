## Convertir un GLB en fichiers glTF séparés

Ouvrez un modèle glTF 2.0 binaire portant l’extension `.glb` ou essayez l’exemple texturé. Cliquez sur **Télécharger le ZIP glTF** pour enregistrer le fichier `.gltf` lisible, le tampon de données `.bin` s’il est présent et les images de texture extraites. Décompressez l’archive avant d’ouvrir le glTF dans un éditeur ou une visionneuse. Gardez les fichiers et le dossier des textures ensemble pour que le modèle puisse retrouver ses ressources.

Les fichiers glTF séparés sont utiles pour examiner le JSON de la scène, remplacer une texture ou modifier et versionner chaque ressource individuellement. La conversion conserve la scène, les matériaux, les animations et les références aux extensions du modèle d’origine. La géométrie binaire et les données de maillage compressées gardent leur format d’origine. Le traitement s’effectue dans votre navigateur.

## Extraire les images de texture individuellement

La section **Textures extraites** répertorie les images intégrées au GLB. Cliquez sur **Télécharger** à côté d’une image pour l’enregistrer séparément. L’outil conserve les octets et l’encodage d’origine des images, y compris pour les formats courants PNG et JPEG et les formats pris en charge par des extensions comme WebP ou KTX2. Vous pouvez télécharger une image KTX2 pour l’ouvrir dans un éditeur compatible même si le navigateur ne peut pas afficher de miniature.

Les textures référencées sous forme de fichiers externes sont répertoriées à part. Conservez ces fichiers à leurs emplacements relatifs d’origine par rapport au glTF exporté. Un modèle peut aussi utiliser de simples couleurs de matériau et ne contenir aucune image.

## Ouvrir le glTF exporté avec ses ressources

Ouvrez le fichier `.gltf`, son fichier `.bin` et les textures ensemble dans la [Visionneuse GLB / glTF](../gltf-viewer/), ou choisissez le dossier décompressé si les textures sont dans des sous-dossiers. Par exemple, un GLB contenant une géométrie intégrée et une texture PNG donne un document glTF, un tampon binaire de géométrie et un fichier de texture. Utilisez le [Convertisseur glTF en GLB](../gltf-to-glb-converter/) pour regrouper les fichiers séparés dans un seul GLB. [Format de fichier glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

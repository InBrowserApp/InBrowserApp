## Ouvrir un volume NIfTI

Choisissez **Ouvrir un fichier NIfTI** ou déposez un fichier `.nii` ou `.nii.gz` dans la visionneuse. Celle-ci lit localement dans votre navigateur les volumes tridimensionnels uniques NIfTI-1 et NIfTI-2. Choisissez **Essayer l’exemple de cerveau** pour explorer un modèle cérébral MNI152 à résolution réduite. [Source de l’exemple MNI152](https://github.com/niivue/niivue-demo-images)

## Parcourir les coupes dans trois directions

Utilisez **Vue des coupes** pour afficher les trois plans ou un seul. **Axial** présente des coupes de bas en haut, **Coronal** d’arrière en avant et **Sagittal** de gauche à droite. Faites glisser un curseur ou cliquez sur l’image pour déplacer le réticule. Vous pouvez aussi sélectionner un curseur au clavier et utiliser les touches fléchées. Si l’orientation anatomique n’est pas précisée dans le fichier, la visionneuse affiche des axes numérotés.

## Consulter les dimensions et l’espacement des voxels

**Dimensions** indique le nombre de voxels le long de chaque axe, dans l’ordre du fichier. **Espacement des voxels** indique la distance entre les centres de voxels voisins sur ces mêmes axes, dans l’unité définie dans l’en-tête. Cet espacement peut varier d’un axe à l’autre. Les plans anatomiques affichés utilisent la transformation spatiale du fichier ; leur nombre de coupes peut donc suivre un ordre d’axes différent. [Référence de l’en-tête NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)

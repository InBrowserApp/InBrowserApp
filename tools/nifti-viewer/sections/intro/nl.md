## Een NIfTI-volume openen

Kies **NIfTI-bestand openen** of sleep een `.nii`- of `.nii.gz`-bestand naar de viewer. De viewer leest afzonderlijke driedimensionale NIfTI-1- en NIfTI-2-volumes lokaal in je browser. Kies **Probeer het hersenvoorbeeld** om een MNI152-hersensjabloon met verminderde resolutie te bekijken. [Bron van het MNI152-voorbeeld](https://github.com/niivue/niivue-demo-images)

## Doorsneden in drie richtingen bekijken

Gebruik **Doorsnedeweergave** om alle drie de vlakken te tonen of op één vlak te focussen. **Axiaal** toont doorsneden van onder naar boven, **Coronaal** van achter naar voren en **Sagittaal** van links naar rechts. Sleep een schuifregelaar of klik op de afbeelding om het dradenkruis te verplaatsen. Je kunt ook een schuifregelaar selecteren en de pijltjestoetsen gebruiken. Als het bestand geen anatomische oriëntatie opgeeft, toont de viewer genummerde assen.

## Dimensies en voxelafstand aflezen

**Dimensies** geeft het aantal voxels langs elke as in de volgorde van het bestand. **Voxelafstand** geeft de afstand tussen de middelpunten van aangrenzende voxels op diezelfde assen, in de eenheid die in de header is vastgelegd. De afstand kan per as verschillen. De weergegeven anatomische vlakken gebruiken de ruimtelijke transformatie van het bestand; hun aantallen doorsneden kunnen daarom een andere asvolgorde volgen. [Naslag voor de NIfTI-header](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)

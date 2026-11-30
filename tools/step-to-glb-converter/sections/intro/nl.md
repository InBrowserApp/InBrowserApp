## STEP of STP naar GLB converteren

Kies **Bestand openen** of sleep een `.step`- of `.stp`-model naar de converter. De conversie gebeurt in je browser en het bestand blijft op je apparaat. Exporteer een samenstelling met alle onderdelen in één STEP-bestand. Kies **Voorbeeld proberen** om de montagebeugel te converteren. Kies daarna **GLB downloaden** en open het resultaat in de [GLB- en glTF-viewer](../gltf-viewer/).

## Schaal en oriëntatie controleren

Een GLB-bestand bundelt een 3D-scène in één binair glTF-bestand voor webviewers en andere toepassingen. GLB gebruikt meters. Een rand van 60 mm in het STEP-model is dus 0,06 m lang in het GLB-bestand. De converter zet de Z-as van het STEP-model om naar de verticale Y-as van glTF. Onderdelen behouden hun positie ten opzichte van elkaar.

## Wat het GLB-bestand overneemt

De converter zet ondersteunde CAD-oppervlakken om in driehoeksnetten. Elk onderdeel blijft een afzonderlijk net en ondersteunde kleuren van lichamen en vlakken blijven behouden. Gebogen oppervlakken worden benaderd met het net. Bewaar het STEP-bestand om de oorspronkelijke CAD-oppervlakken te bewerken of op te meten.

Open het CAD-model vóór conversie in de [STEP-viewer](../step-viewer/) om het te controleren. Voor een slicer die STL accepteert, gebruik je de [STEP naar STL-converter](../step-to-stl-converter/).

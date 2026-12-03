## Aprire un volume NIfTI

Seleziona **Apri file NIfTI** o trascina un file `.nii` o `.nii.gz` nel visualizzatore. Il visualizzatore legge singoli volumi tridimensionali NIfTI-1 e NIfTI-2 localmente nel browser. Seleziona **Prova l’esempio del cervello** per esplorare un modello cerebrale MNI152 a risoluzione ridotta. [Fonte dell’esempio MNI152](https://github.com/niivue/niivue-demo-images)

## Scorrere le sezioni in tre direzioni

Usa **Vista delle sezioni** per mostrare tutti e tre i piani o concentrarti su uno solo. **Assiale** mostra sezioni dal basso verso l’alto, **Coronale** da dietro in avanti e **Sagittale** da sinistra a destra. Trascina un cursore o fai clic sull’immagine per spostare il mirino. Puoi anche selezionare un cursore e usare i tasti freccia. Se il file non specifica l’orientamento anatomico, il visualizzatore mostra assi numerici.

## Consultare dimensioni e spaziatura dei voxel

**Dimensioni** indica il numero di voxel lungo ciascun asse nell’ordine del file. **Spaziatura dei voxel** indica la distanza tra i centri dei voxel adiacenti sugli stessi assi, nell’unità definita nell’intestazione. La spaziatura può variare tra gli assi. I piani anatomici visualizzati usano la trasformazione spaziale del file, quindi il numero di sezioni può seguire un ordine degli assi diverso. [Riferimento dell’intestazione NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)

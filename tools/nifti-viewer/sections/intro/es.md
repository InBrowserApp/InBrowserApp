## Abrir un volumen NIfTI

Selecciona **Abrir archivo NIfTI** o arrastra un archivo `.nii` o `.nii.gz` al visor. Este lee volúmenes tridimensionales individuales NIfTI-1 y NIfTI-2 localmente en tu navegador. Selecciona **Probar el ejemplo de cerebro** para explorar una plantilla cerebral MNI152 de resolución reducida. [Fuente del ejemplo MNI152](https://github.com/niivue/niivue-demo-images)

## Recorrer cortes en tres direcciones

Usa **Vista de cortes** para mostrar los tres planos o centrarte en uno. **Axial** muestra cortes de abajo arriba, **Coronal** de atrás hacia delante y **Sagital** de izquierda a derecha. Arrastra un control deslizante o haz clic en la imagen para mover la cruz de referencia. También puedes seleccionar un control deslizante y usar las teclas de flecha. Si el archivo no especifica la orientación anatómica, el visor muestra ejes numéricos.

## Consultar dimensiones y espaciado entre vóxeles

**Dimensiones** indica el número de vóxeles a lo largo de cada eje en el orden del archivo. **Espaciado entre vóxeles** indica la distancia entre los centros de vóxeles adyacentes en esos mismos ejes, en la unidad definida en la cabecera. El espaciado puede variar entre ejes. Los planos anatómicos mostrados usan la transformación espacial del archivo, por lo que sus números de cortes pueden seguir un orden de ejes diferente. [Referencia de la cabecera NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)

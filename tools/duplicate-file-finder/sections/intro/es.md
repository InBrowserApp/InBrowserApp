## Cómo encontrar archivos duplicados en una carpeta

Selecciona **Elegir carpeta** para analizar una carpeta y sus subcarpetas. Pruébalo con descargas, fotos exportadas o una copia de seguridad antigua. El informe agrupa los archivos con contenido idéntico y muestra la ruta de cada copia. Usa **Copiar rutas** para guardar la lista de cada grupo mientras revisas los archivos en tu gestor de archivos. El análisis se ejecuta en el navegador y los archivos permanecen en tu dispositivo.

## ¿Cómo se detectan los archivos duplicados?

Los archivos del mismo tamaño son candidatos. La herramienta lee cada candidato por partes y compara su suma SHA-256 con las de los demás candidatos del mismo tamaño. Por ejemplo, `Downloads/photos/beach.jpg` y `Downloads/backup/beach-copy.jpg` aparecen en el mismo grupo si contienen los mismos bytes. Una foto redimensionada, un documento editado o un archivo que solo comparte el nombre pueden tener contenido diferente.

## ¿Qué significa el tamaño de las copias adicionales?

La herramienta cuenta los archivos que podrías eliminar si conservaras una copia de cada grupo. Un grupo con tres copias de un archivo de 4 MiB tiene dos copias adicionales que suman 8 MiB. Primero aparecen los grupos con más espacio en copias adicionales. Decide qué ruta conservar según dónde uses el archivo. Los traslados y eliminaciones se realizan en tu gestor de archivos.

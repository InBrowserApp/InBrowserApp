## Organiza las fotos por fecha de captura

Selecciona fotos JPEG, HEIC, PNG o TIFF de una o varias cámaras. Elige un formato de fecha, revisa los nombres propuestos y descarga el ZIP. Extráelo en una carpeta nueva y ordena por nombre de archivo para ver las fotos en orden de captura. Los archivos originales permanecen en su lugar.

Por ejemplo, una foto llamada `IMG_4081.JPG` tomada el 5 de marzo de 2024 a las 14:07:09 se convierte en `2024-03-05_14-07-09.JPG`. Si conservas el nombre original, obtienes `2024-03-05_14-07-09_IMG_4081.JPG`. Si varias fotos tienen el mismo nombre, la herramienta añade `_002`, `_003` y así sucesivamente en el orden de selección. Los nombres largos pueden acortarse y los caracteres problemáticos sustituirse para la extracción.

## Por qué se omiten algunas fotos

La herramienta lee la etiqueta EXIF `DateTimeOriginal` tal como la registró la cámara, sin convertir zonas horarias. Comprueba que los relojes de las cámaras coincidan antes de combinar colecciones. La fecha de modificación de un archivo puede cambiar al copiarlo o editarlo, por lo que nunca se usa como sustituto.

Las capturas de pantalla, imágenes editadas y fotos de aplicaciones de mensajería suelen carecer de una fecha y hora de captura completas. Comprueba un archivo en el [visor EXIF](/es/tools/exif-viewer/) o usa el [renombrador de archivos por lotes](/es/tools/batch-file-renamer/) para numerar archivos sin fecha.

El ZIP contiene el contenido original de los archivos, incluidos los datos de ubicación. Si quieres eliminar esa información, usa el [limpiador de metadatos de imágenes](/es/tools/image-metadata-cleaner/) en las copias renombradas antes de compartirlas.

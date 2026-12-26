## Exporta metadatos de fotos a una hoja de cálculo

Selecciona varias fotos originales o arrástralas juntas. Revisa la tabla, decide si incluir coordenadas GPS y descarga el CSV UTF-8. Cada archivo ocupa una fila en el orden de selección, aunque dos tengan el mismo nombre. En Excel u otra hoja de cálculo, filtra por modelo de cámara u ordena por fecha de captura.

## Leer los ajustes de cámara en el CSV

La fecha de captura procede de la etiqueta EXIF `DateTimeOriginal`. La hora de cámara `2025:04:12 16:30:00` se escribe como `2025-04-12 16:30:00` sin cambiar de zona horaria. Nunca se sustituye por la fecha de modificación del archivo.

El tiempo de exposición se expresa en segundos. Una velocidad de 1/250 s pasa a `0.004`. Una foto tomada a f/2.8 con un objetivo de 50 mm tiene un número f de `2.8` y una distancia focal de `50`. Marca, modelo, objetivo, ISO y tamaño en bytes tienen columnas separadas.

## ¿Por qué hay celdas vacías?

Una imagen legible puede carecer de algunas o todas las etiquetas seleccionadas. Las capturas de pantalla y aplicaciones de mensajería suelen omitir los datos EXIF. Un archivo ilegible puede estar dañado o tener un formato no compatible. Ambos permanecen en el CSV para comparar la lista con los originales. Usa el [visor EXIF](../exif-viewer/) para examinar un archivo en detalle.

Las coordenadas se excluyen por defecto. Actívalas solo si deseas compartir las ubicaciones registradas. El CSV usa grados decimales y valores negativos para el sur y el oeste. Comprueba también los nombres y horas de captura antes de compartir. Para eliminar metadatos de las fotos, usa el [limpiador de metadatos de imágenes](../image-metadata-cleaner/).

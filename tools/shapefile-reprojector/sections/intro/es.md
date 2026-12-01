## Cómo reproyectar Shapefiles

Abre uno o varios ZIP que contengan Shapefiles o selecciona juntos los archivos .shp, .dbf, .shx y .prj. Mantén juntos los archivos asociados con el mismo nombre base. Deja «SRC de origen» en blanco para usar el .prj de cada conjunto de datos. Si el .prj falta o es incorrecto, introduce el SRC de origen. Elige el SRC de destino y pulsa «Reproyectar conjuntos de datos».

## Qué cambia en el resultado

La reproyección transforma las coordenadas X e Y, actualiza el índice de geometrías y escribe el sistema de coordenadas de destino en un nuevo .prj. La herramienta conserva los atributos del .dbf, la codificación indicada en el .cpg y los valores Z y M. Puedes usar un código EPSG, una cadena PROJ o una definición WKT de un SRC horizontal que sean compatibles.

## Cómo usar el ZIP descargado

Descarga un conjunto de datos en ZIP o descarga todo el lote. Extrae el ZIP y abre el .shp en tu SIG junto con sus archivos asociados. Los archivos que se hayan reproyectado correctamente siguen disponibles aunque otro conjunto de datos necesite un SRC de origen distinto. La reproyección y la creación del ZIP se hacen en tu navegador.

## Abrir un archivo HDF5

Selecciona **Abrir archivo HDF5** o arrastra un archivo `.h5` o `.hdf5` al visor. HDF5 almacena datos científicos y de ingeniería en una jerarquía de grupos y conjuntos de datos. Expande un grupo en **Contenido del archivo** para encontrar sus conjuntos de datos, o selecciona el grupo raíz para inspeccionar los atributos del archivo.

## Leer atributos y secciones de matrices

Selecciona un conjunto de datos para ver su tipo de datos y su forma. Usa **Atributos** para inspeccionar metadatos como unidades, etiquetas y descripciones junto con los valores almacenados. La pestaña **Datos** muestra una pequeña parte de la matriz. Para matrices de tres o más dimensiones, introduce el índice de cada eje anterior y usa **Primera fila** y **Primera columna** para elegir un intervalo en las dos últimas dimensiones. Selecciona **Leer sección** para actualizar la tabla. Los índices comienzan en cero.

## Explorar el archivo localmente

El visor se ejecuta en un worker del navegador y lee las partes seleccionadas del archivo en tu dispositivo. Puede leer datos HDF5 habituales de tipo numérico, texto y compuesto, incluidos conjuntos de datos comprimidos con gzip. Los enlaces a otros archivos muestran sus destinos. Los conjuntos de datos que requieren un filtro adicional o datos de otro archivo pueden mostrar solo metadatos.

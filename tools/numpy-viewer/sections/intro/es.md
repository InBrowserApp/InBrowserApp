## Cómo abrir un archivo NPY o NPZ en línea

Selecciona o suelta un archivo `.npy` o `.npz` de NumPy. Un archivo NPY almacena un solo array. Un archivo NPZ es un ZIP que contiene arrays NPY. Usa el selector de arrays para cambiar entre los arrays con nombre de un archivo NPZ, incluidos los archivos creados con `numpy.savez_compressed`.

## Consultar las dimensiones, el tipo de datos y los valores

Las dimensiones (shape) indican la longitud de cada eje. Por ejemplo, `[6, 4]` significa seis filas y cuatro columnas. El visor muestra el tipo de datos (dtype) tal como se guarda en el archivo. Usa la vista previa para comprobar algunos valores. Los índices empiezan en cero y los valores aparecen en el orden de almacenamiento declarado, C o Fortran.

## Formatos y tipos de datos compatibles

El visor lee las versiones 1, 2 y 3 del formato NPY y muestra vistas previas de enteros estándar, números en coma flotante, números complejos, booleanos y texto de ancho fijo. Las cabeceras también proporcionan metadatos de arrays estructurados y arrays de objetos de Python. La vista previa se genera localmente a partir de una parte limitada del array seleccionado. Los objetos de Python serializados con pickle quedan sin abrir.

[Especificación del formato NPY de NumPy](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Documentación del formato NPZ de NumPy](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)

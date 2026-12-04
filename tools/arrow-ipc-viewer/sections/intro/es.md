## Abrir un archivo Arrow o Feather

Selecciona **Abrir archivo de datos** o arrastra un archivo `.arrow` o `.feather` al visor. Se admiten archivos y flujos Apache Arrow IPC. Feather v2 utiliza el mismo formato de archivo Arrow IPC. El visor lee datos sin comprimir y datos comprimidos con LZ4 o Zstandard. Si tienes un archivo Feather v1, guárdalo como Feather v2 en el programa que lo creó.

## Explorar filas y consultar el esquema

En **Datos**, usa los controles de página para explorar los registros. Selecciona una celda para ver su valor completo, incluidos textos largos, listas y registros anidados. La tabla muestra los valores ausentes como `null`. En **Esquema**, consulta el tipo de datos de cada columna, sigue los campos con sangría de los tipos anidados y comprueba si un campo puede contener valores nulos.

## Consultar números y marcas de tiempo localmente

El visor conserva los dígitos de los enteros de 64 bits y los números decimales. Las marcas de tiempo con zona horaria se muestran en UTC; la zona horaria original y la precisión se indican en el esquema. El archivo se decodifica en un worker del navegador en tu dispositivo. El tamaño máximo del archivo depende de la memoria disponible en el navegador.

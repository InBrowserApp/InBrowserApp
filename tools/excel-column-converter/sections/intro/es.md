## Convertir letras y números de columnas de Excel

Introduce una etiqueta de columna como `AA`, un número como `27` o una referencia de celda como `$AA$12`. Los tres identifican la misma columna. Pega varias entradas para convertirlas en orden. Copia el resultado que necesites para pegar un valor por fila en una hoja de cálculo.

Por ejemplo, `Z AA 52 $BC$7` da las letras **Z, AA, AZ, BC** y los números de columna **26, 27, 52, 55**. El convertidor conserva los duplicados e ignora la fila al calcular la columna. Usa referencias individuales sin nombres de hoja ni rangos.

## ¿Por qué AA va después de Z?

Excel asigna a las letras de la A a la Z los valores del 1 al 26. Cada posición a la izquierda vale 26 veces más. Por ejemplo, `BC = 2 × 26 + 3 = 55`. Para convertir un número en letras, resta uno antes de calcular el resto módulo 26. Así, el resto cero representa la A.

Las hojas de Excel modernas van de **A a XFD** (1 a 16384) y tienen hasta 1048576 filas. En Excel, `=COLUMNA(BC7)` devuelve 55.

## Números de columna e índices desde cero

Excel cuenta la primera columna como 1. Muchos lenguajes de programación cuentan el primer elemento de un arreglo como 0, por lo que BC corresponde al índice 54 en una fila que empieza en A. Si una selección empieza más adelante, resta el número de su primera columna.

Usa el [visor de Excel](/tools/xlsx-viewer/) para revisar un libro o el [editor de CSV](/tools/csv-editor/) para examinar el orden de los campos de un archivo de datos.

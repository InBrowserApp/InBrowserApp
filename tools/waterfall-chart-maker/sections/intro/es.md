## ¿Cómo creo un gráfico en cascada a partir de una hoja de cálculo?

Pega dos columnas con las etiquetas a la izquierda y los importes a la derecha. Ordena las filas como quieras que aparezcan en el gráfico y omite los encabezados y los separadores de miles. El primer importe es el saldo inicial. Cada número posterior representa una variación. Usa el signo menos para indicar una disminución.

Un gráfico en cascada, también llamado gráfico puente, muestra cómo afecta cada variación al saldo. Las columnas flotantes parten del saldo anterior. Las líneas de conexión permiten seguir la evolución del saldo incluso cuando cruza el cero.

## ¿Cómo funcionan los subtotales?

Escribe `=` en lugar de un importe para trazar una columna desde cero hasta el saldo actual. El subtotal no modifica el saldo acumulado. En el ejemplo, al saldo inicial de 1200 se suman 900 por ventas y se restan 400 por materiales. Quedan **1700** antes de pagar el alquiler. Al descontar los 350 del alquiler, quedan **1350**.

El total final aparece automáticamente. Si quieres darle un nombre, escribe la etiqueta y `=` en la última fila. Si la hoja de cálculo ya incluye un total calculado, sustituye su importe por `=` para no contarlo dos veces.

## ¿Cómo uso el gráfico en un informe?

Antes de exportar, comprueba el saldo de cada fila en la tabla. Añade un título que indique el periodo y las unidades. Usa PNG para diapositivas o correos electrónicos y SVG para cambiar el tamaño del gráfico sin que el texto y las columnas pierdan nitidez. Ambos archivos contienen el gráfico completo, incluso en una pantalla estrecha.

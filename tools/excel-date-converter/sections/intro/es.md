## ¿Por qué mi fecha de Excel se convirtió en un número?

Excel almacena las fechas como un número de días. Una exportación CSV o una celda con formato numérico puede mostrar ese valor. Pega aquí una columna para convertir cada número en fecha y cada fecha en número de serie. Copia los resultados de vuelta a tu hoja. Las filas vacías mantienen la alineación y los datos permanecen en tu navegador.

En el sistema **1900**, `40729` corresponde a `2011-07-05`. La parte decimal indica la hora: `40729,5` corresponde a `2011-07-05 12:00:00`. A la inversa, `2011-07-05 06:00` da `40729,25`. Las horas se redondean al segundo más cercano, sin ajuste de zona horaria.

## ¿Qué sistema de fechas debo elegir?

La mayoría de los libros usan **1900**, donde `1` es `1900-01-01`. Algunos libros antiguos de Mac usan **1904**, donde `0` es `1904-01-01`. Para una misma fecha, los números de serie difieren en **1.462 días**. Por ejemplo, `2011-07-05` es `39267` en el sistema 1904. Si las fechas se desvían unos cuatro años, comprueba la configuración del libro antes de cambiar los datos.

Por compatibilidad con las primeras hojas de cálculo, Excel cuenta un día bisiesto ficticio en 1900. El número `59` es el 28 de febrero y `61` es el 1 de marzo. Este conversor señala el día `60` en vez de devolver una fecha incorrecta.

## Cómo volver a pegar fechas en Excel

Usa el orden año-mes-día para evitar ambigüedades. Introduce números sin separador de miles; se aceptan punto y coma como separador decimal. Aplica el formato **Fecha** u **Hora** a las celdas de destino para mostrar los números de serie como fechas u horas. Para conservar los textos de fecha convertidos exactamente como aparecen, aplica el formato **Texto** antes de pegar.

Para segundos desde 1970, usa el [conversor de marcas de tiempo Unix](/tools/unix-timestamp-converter/). Para revisar el formato original de las celdas, abre el libro en el [visor de Excel](/tools/xlsx-viewer/).

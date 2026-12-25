## Cómo cambiar el separador de un CSV sin dividir las celdas

Pega una tabla o abre un archivo CSV, TSV o de texto. Comprueba el separador de entrada y el número de columnas. Si el archivo usa comas decimales o varios signos de puntuación, elige el separador de entrada manualmente. La detección automática puede fallar, sobre todo si solo hay una fila o una columna. Para los archivos TSV, el conversor usa tabulaciones a menos que el propio archivo indique otro separador o tú elijas uno distinto.

Elige el separador de salida que requiera la aplicación de destino. En modo automático, el conversor transforma los CSV separados por comas en archivos TSV. Si la entrada usa tabulaciones, puntos y comas o barras verticales, la salida usa comas. Copia el texto convertido o descarga el archivo. Los datos se procesan localmente en tu navegador.

## Cómo cambiar el punto y coma por una coma en un archivo exportado de Excel

Algunas configuraciones regionales usan la coma como separador decimal y el punto y coma para separar las columnas. Por ejemplo, la fila `001;"Lee, Sam";12,50` pasa a ser `001,"Lee, Sam","12,50"` en un CSV separado por comas. Tanto el nombre como el precio se mantienen en sus respectivas celdas. Sustituir a mano todas las comas o todos los puntos y comas puede alterar los valores.

El conversor conserva la primera fila, los campos vacíos, las líneas en blanco y los saltos de línea dentro de las celdas entrecomilladas. Si un campo entrecomillado contiene comillas dobles como parte del texto, las duplica. También puede entrecomillar celdas que contengan otros separadores habituales o espacios al principio o al final. Los números, las fechas y las fórmulas se mantienen como texto durante la conversión.

## Qué comprobar antes de importar

Los archivos descargados usan UTF-8. Si el archivo empieza con una directiva de Excel como `sep=;`, esta determina el separador de entrada y se omite en el resultado. Usa archivos UTF-8 o archivos UTF-16 con marca de orden de bytes. La salida con tabulaciones sigue las reglas de CSV para las comillas. Comprueba que la aplicación de destino admita campos entrecomillados.

Al abrir archivos de texto, las aplicaciones de hojas de cálculo pueden eliminar ceros iniciales o evaluar fórmulas. Importa los identificadores como texto y revisa los valores de fuentes poco fiables antes de abrirlos en una hoja de cálculo. Usa el [Editor de CSV](/es/tools/csv-editor/) para modificar celdas individuales, el [Conversor de CSV / TSV a XLSX](/es/tools/csv-to-xlsx-converter/) para crear un libro de Excel o el [Conversor de listas separadas por comas](/es/tools/comma-separated-list-converter/) para convertir una sola lista.

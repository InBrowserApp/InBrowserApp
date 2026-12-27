## Quitar espacios extra sin perder los saltos de línea

Pega texto de una página web, un PDF o una hoja de cálculo. De forma predeterminada se quitan los espacios al inicio y al final de cada línea y se reducen los espacios normales consecutivos a uno. Por ejemplo, `Té   verde` pasa a ser `Té verde`. Se conservan el orden, las líneas vacías y el salto de línea final. Copia el resultado o descarga un archivo de texto UTF-8. El texto se procesa en tu navegador.

## Limpiar celdas y conservar las columnas

Al copiar un rango de Excel o de Hojas de cálculo de Google, el portapapeles suele separar las celdas con tabulaciones y las filas con saltos de línea. Deja desactivada la conversión de tabulaciones para limpiar cada celda por separado. Dos tabulaciones seguidas siguen indicando una columna vacía, así que puedes pegar los datos en el mismo rango. Como se procesa texto sin formato, revisa la vista previa si una celda contiene una tabulación o un salto de línea.

Para convertir la tabla en líneas de texto, transforma las tabulaciones en espacios y mantén activa la reducción de espacios consecutivos. Para quitar solo los espacios iniciales y finales, desactiva tanto esa reducción como la sustitución de espacios de no separación. Si trabajas con código o datos de ancho fijo, comprueba la sangría y la alineación en la vista previa.

## ¿Por qué quedan espacios después de usar ESPACIOS?

La función ESPACIOS de Excel (TRIM en inglés) actúa sobre el espacio normal (`U+0020`). Las páginas web suelen usar un espacio de no separación (`U+00A0`) entre una cifra y su unidad para mantenerlas en la misma línea. Esta herramienta puede sustituirlo, junto con el espacio estrecho de no separación (`U+202F`), antes de recortar los extremos. Desactiva la opción para conservar esas reglas de salto de línea.

Los demás caracteres, incluidos los espacios de ancho completo y las marcas de ancho cero, se conservan. Usa el [Comprobador de caracteres invisibles Unicode](../unicode-invisible-character-checker/) para localizar marcas ocultas o [Eliminar saltos de línea](../remove-line-breaks/) para unir frases partidas.

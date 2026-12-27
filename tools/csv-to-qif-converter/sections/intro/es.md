## Convertir un extracto bancario a QIF

Abre una exportación CSV o TSV de una sola cuenta y moneda. Si hay un título sobre la tabla, selecciona la fila con los nombres de las columnas. Asigna fecha, beneficiario e importe. Si hay columnas separadas de débito y crédito, asigna los cargos a salidas y los abonos a entradas.

Compara los totales con el extracto. Una compra debe ser negativa y un abono positivo. Si el banco indica las compras con tarjeta como positivas, invierte el signo de la columna única de importes. Para `1,234`, selecciona expresamente el separador decimal y comprueba si la vista previa muestra el entero 1234 o el decimal 1.234.

## Elegir por separado las fechas de entrada y salida

En un CSV con el día primero, `03/04/2026` significa 3 de abril. Si eliges una salida QIF con el mes primero, la fecha será `D04/03/2026`. Selecciona el mismo orden en el programa de destino y comprueba el primer registro antes de importar todo el archivo.

Para un pago de 48.25, `T-48.25` indica el importe con signo. Las líneas `P`, `M` y `L` contienen el beneficiario, la nota y la categoría. Cada movimiento termina con `^`. Los saltos de línea dentro de los campos se convierten en espacios. Dos puntos pueden separar una categoría y una subcategoría, como en `Food:Groceries`.

## ¿Qué puedo importar?

La descarga es un archivo Quicken Interchange Format en UTF-8 para una cuenta bancaria, de tarjeta de crédito o de efectivo. Elige la cuenta de destino y la moneda correspondientes en tu programa. La compatibilidad depende del programa y de su versión. Comprueba si hay duplicados antes de importar las mismas fechas dos veces.

Puedes usar hasta 50.000 filas de datos y 8 MiB. Cada fila representa un movimiento. El conversor no admite operaciones de inversión, transferencias entre cuentas ni categorías divididas. Corrige las filas con el [editor CSV](/es/tools/csv-editor/). Si el programa necesita datos de cuenta y código de moneda, prueba [CSV a OFX](/es/tools/csv-to-ofx-converter/). Para examinar un QIF existente, usa [QIF a CSV](/es/tools/qif-to-csv-converter/).

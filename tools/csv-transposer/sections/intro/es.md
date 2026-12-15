## Cómo transponer un archivo CSV o una hoja de cálculo

Abre un archivo CSV o TSV. También puedes pegar celdas copiadas de Excel o Google Sheets. Selecciona **Transponer tabla**. La primera fila pasa a ser la primera columna. Si la lista ocupa una sola columna, se convierte en una sola fila. Los valores conservan su orden y el archivo original permanece en tu dispositivo.

Este informe de ventas tiene tres filas y cuatro columnas.

```csv
Producto,Ene,Feb,Mar
Té,18,21,16
Café,24,19,25
```

Al transponer la tabla, cada mes pasa a ocupar una fila. El resultado tiene cuatro filas y tres columnas.

```csv
Producto,Té,Café
Ene,18,24
Feb,21,19
Mar,16,25
```

## ¿Qué pasa con los encabezados, las comillas y las celdas que faltan?

Cada fila se convierte en una columna con todas sus celdas, incluidos los encabezados y los valores repetidos. Dentro de los campos entre comillas se conservan los separadores, las comillas dobles escapadas y los saltos de línea. Las filas cortas se completan con celdas vacías a la derecha hasta alcanzar el ancho de la fila más larga. El límite es de un millón de celdas en la tabla transpuesta, incluidas las que se añaden al completar las filas.

Si la vista previa muestra un número de columnas incorrecto, elige el separador manualmente. Puedes usar una coma, una tabulación, un punto y coma o una barra vertical. Para un rango copiado de una hoja de cálculo, elige **Tabulación**. Se admiten archivos en UTF-8 o en UTF-16 con marca de orden de bytes (BOM). Si antes quieres filtrar filas o cambiar el orden de algunas columnas, abre el [Editor de CSV](/es/tools/csv-editor/).

## Copiar la tabla o descargar un archivo

**Copiar tabla** separa las celdas con tabulaciones para que puedas pegar los datos en una hoja de cálculo. Al copiar, se añade un apóstrofo delante de identificadores como `00123` y de valores que empiezan por `=`, `+`, `-` o `@` para que la hoja de cálculo los trate como texto.

Descarga el archivo delimitado para conservar los valores originales, incluidos los ceros iniciales, sin añadir esos apóstrofos. Al abrir el archivo, la hoja de cálculo puede interpretar algunos valores como fechas, números o fórmulas. Si los datos proceden de una fuente que no es de confianza, impórtalos como texto. Para crear un libro de Excel, abre el archivo descargado en el [Conversor de CSV / TSV a XLSX](/es/tools/csv-to-xlsx-converter/).

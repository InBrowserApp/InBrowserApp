## Cómo crear una tabla dinámica desde CSV

Pega celdas de Excel o Google Sheets, incluida la fila de encabezados, o abre un archivo CSV o TSV UTF-8. Asigna un nombre distinto a cada columna. Si las columnas no son correctas, selecciona el separador explícitamente. Para usar un libro, primero [exporta una hoja como CSV](/es/tools/spreadsheet-data-export/).

Para un informe de ventas, elige **Región** para filas y **Producto** para columnas. Selecciona **Suma** y usa **Cantidad** como valor. Si la región Norte tiene dos pedidos de té de 2 y 5 unidades y uno de café de 3, su fila muestra 7 para té, 3 para café y 10 en total. Elige **Contar filas** para contar los tres pedidos. Deja las columnas sin definir para obtener un resultado por región.

## Cómo funcionan los totales y las celdas vacías

Cada total usa los registros originales. Por ejemplo, un grupo con valores 2 y 4 y otro con solo 12 tienen una media general de **6**, calculada como `(2 + 4 + 12) / 3`. Promediar las dos medias de grupo daría incorrectamente 7,5.

El recuento de filas incluye registros con valores vacíos. Suma, media, mínimo y máximo omiten los valores vacíos. Un resultado vacío significa que no hubo registros que contribuyeran. Un cero es un resultado calculado. Las etiquetas de grupo vacías forman su propio grupo. Las etiquetas distinguen mayúsculas y los grupos aparecen en orden de primera aparición.

## Copiar o descargar el resumen

Elige el punto o la coma decimal que usan tus números. Elimina antes separadores de miles, símbolos de moneda y unidades. Las medias se redondean a 12 cifras significativas. Copia la tabla como texto separado por tabulaciones para una hoja de cálculo o descarga un CSV UTF-8. La exportación contiene valores sin fórmulas. Las etiquetas que podrían iniciar fórmulas reciben un apóstrofo inicial.

Tus datos permanecen en este navegador. El límite de entrada es 256 KiB, 100 columnas y 50.000 celdas. Si hay demasiados grupos, prueba un campo menos detallado o filtra los datos en el [editor CSV](/es/tools/csv-editor/).

## Cómo comparar dos libros de Excel

Elige el archivo anterior en **Libro original** y la versión más reciente en **Libro actualizado**. La comparación comienza automáticamente. Examina las hojas con el mismo nombre, incluidas las ocultas, y compara las celdas con la misma dirección. Puedes usar archivos XLSX y XLSM sin subirlos.

Filtra el informe por hoja o tipo de cambio. Selecciona **Descargar informe CSV completo** para exportar todas las diferencias, incluidas las que quedan fuera de los filtros actuales. El CSV separa las fórmulas de los valores guardados y antepone un apóstrofo al texto de las fórmulas para que las hojas de cálculo lo lean como texto.

## Detectar un cambio de fórmula aunque el total sea igual

Prueba el ejemplo de presupuesto. En `Budget!B4`, la fórmula original es `=SUM(B2:B3)` y la actualizada es `=B2+B3`. Ambas devuelven `1500`, pero la fórmula ha cambiado. Si una fórmula sigue igual pero cambia su resultado guardado, el informe registra un cambio de valor. Una celda con ambos cambios se cuenta una sola vez, como cambio de fórmula.

Los archivos de Excel pueden contener un resultado guardado del último cálculo. Esta herramienta lee ese resultado sin recalcular las fórmulas. Si falta un resultado o está desactualizado, recalcula y guarda los libros en Excel antes de compararlos de nuevo. Cuando Excel almacena una fórmula una sola vez para un intervalo de celdas, el texto como `"Q1"` dentro de la fórmula puede confundirse con una referencia de celda. Comprueba en Excel los cambios inesperados en estas fórmulas compartidas.

## ¿Qué ocurre cuando se mueven filas u hojas?

El orden de las hojas no importa. Una hoja renombrada aparece como una hoja eliminada y otra añadida. Cada una se enumera una sola vez. La herramienta compara celdas solo en hojas presentes en ambos archivos. Insertar una fila puede cambiar muchas direcciones. Para una tabla ordenada de forma diferente en cada archivo, usa [Comparar archivos Excel y CSV](../compare-excel-csv/) para relacionar registros por ID.

## ¿Qué incluye la comparación?

El informe compara los valores almacenados y sus tipos, incluidos números y texto, además de las expresiones de las fórmulas. En la vista previa, las comillas distinguen el texto de los números. Las fechas aparecen como sus números de serie subyacentes de Excel. El formato, los gráficos, comentarios, macros, visibilidad de hojas y cambios de diseño quedan fuera de la comparación. Primero hay que desbloquear los archivos protegidos con contraseña. Abre cualquiera de las versiones en el [Visor XLSX](../xlsx-viewer/) para revisar su diseño.

## Extrae una tabla de una página web

Copia la tabla en el navegador y pégala en el cuadro de origen. Si el portapapeles incluye HTML, el convertidor usa ese marcado. Si solo ves texto sin formato, copia el elemento `<table>` del código fuente de la página o abre un archivo HTML UTF-8 guardado. Una dirección web por sí sola no carga la página.

Si hay varias tablas, elige una. La vista previa muestra hasta 10 filas. Copia o descarga para obtener toda la tabla seleccionada, incluidas las filas de encabezado. La descarga incluye una marca de orden de bytes UTF-8 para ayudar a las hojas de cálculo a reconocer texto en otros idiomas.

## Cómo se convierten las celdas en campos CSV

Cada `<tr>` se convierte en una fila. Una celda con `Té, verde` seguida de una cantidad de `2` se convierte en `"Té, verde","2"`. Las comillas dobles dentro de un valor se duplican. Los saltos de línea de `<br>` permanecen dentro del campo entre comillas. Usa el [editor CSV](/es/tools/csv-editor/) para revisar o cambiar valores individuales.

Una celda combinada conserva su texto en la posición superior izquierda. Las demás posiciones cubiertas por `rowspan` o `colspan` quedan vacías. Las filas cortas se rellenan con campos vacíos. Las tablas anidadas se enumeran por separado y su texto se excluye de la tabla principal.

## ¿Qué se exporta?

El convertidor lee la estructura HTML localmente. No ejecuta scripts, descarga imágenes ni aplica CSS. Omite los elementos con el atributo `hidden`. Los enlaces aportan su texto. No se reproducen colores, fórmulas ni controles interactivos.

Los valores que parecen fórmulas de hoja de cálculo reciben un apóstrofo inicial. Revisa los datos no fiables antes de abrirlos e importa los identificadores como texto para conservar los ceros iniciales. Para la conversión inversa, usa [CSV a tabla HTML](/es/tools/csv-to-html-table-converter/).

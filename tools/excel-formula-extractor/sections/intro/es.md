## Encuentra fórmulas en un libro de Excel

Elige un archivo XLSX o XLSM para listar las fórmulas de celda, incluidas las de hojas ocultas. Limita la lista a una hoja o busca texto como `SUM(`, `#REF!` o una dirección de celda. La búsqueda encuentra fragmentos de la fórmula o dirección. No rastrea dependencias.

Por ejemplo, si un presupuesto muestra `1500` en `B4`, puedes comprobar si contiene `=SUM(B2:B3)`. Un total escrito manualmente no aparecerá en la lista. Usa el [visor de hojas de cálculo](../xlsx-viewer/) para examinar las celdas cercanas o [Comparar libros de Excel](../compare-excel-workbooks/) para revisar cambios entre versiones.

## Copia una fórmula o exporta coincidencias

Copia una fórmula con su `=` inicial. Al pegarla en una hoja de cálculo puede ejecutarse, así que revísala antes. El CSV incluye todas las coincidencias, incluso las situadas debajo de la lista visible. Añade un apóstrofo inicial al texto de la fórmula para que puedas examinarlo como texto.

## Cómo interpretar los resultados guardados

El libro permanece en tu navegador. La herramienta no ejecuta macros ni recalcula fórmulas. Los resultados guardados pueden faltar o estar desactualizados. Para actualizarlos, recalcula y guarda el libro en Excel.

Las fórmulas usan los nombres de funciones y separadores del archivo, que pueden diferir de tu configuración de Excel. Las fórmulas compartidas se reconstruyen, así que revisa texto entre comillas como `"Q1"` que se parezca a una dirección de celda. Las fórmulas matriciales pueden aparecer solo en la celda inicial. La lista excluye nombres definidos y reglas de formato condicional.

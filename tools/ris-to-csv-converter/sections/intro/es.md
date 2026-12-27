## Cómo abrir un archivo RIS en Excel

Exporta las referencias desde una base de datos académica o un gestor como Zotero o EndNote. Elige RIS e incluye resúmenes y palabras clave si los necesitas para la selección. Suelta aquí el archivo UTF-8, revisa la vista previa y descarga el CSV. En Excel o Google Sheets, impórtalo como archivo separado por comas. Configura las columnas de identificadores y fechas como texto para conservar ceros iniciales y fechas originales.

Cada referencia ocupa una fila, incluidos los duplicados. El conversor funciona localmente y no busca metadatos ausentes. El límite es de 10 MiB por archivo y un millón de celdas por tabla.

## ¿Qué significan las cabeceras?

El CSV conserva las etiquetas RIS originales de dos caracteres como cabeceras. Un registro comienza con `TY` (tipo) y termina con `ER`, que marca el límite y no tiene columna. Los campos habituales incluyen `TI` para título, `AU` para autor, `PY` para fecha de publicación, `DO` para DOI, `AB` para resumen y `KW` para palabras clave.

Por ejemplo, dos líneas `AU` con **Lee, Kim** y **Costa, Ana** se convierten en **Lee, Kim | Costa, Ana** en una celda. Las líneas continuadas se unen con espacios. Los campos ausentes quedan vacíos. Las etiquetas alternativas como `TI` y `T1` permanecen en columnas separadas, aunque la vista previa muestre ambas como títulos. Un apóstrofo inicial protege el texto que la hoja de cálculo podría interpretar como fórmula.

## Preparar una revisión bibliográfica

Ordena la hoja por año o añade columnas para decisiones de inclusión y notas. Conserva el RIS como biblioteca original. Para BibTeX o citas con formato, usa el [conversor de bibliografías](/es/tools/bibliography-converter/). Para revisar DOI repetidos antes de la selección, prueba el [eliminador de duplicados CSV](/es/tools/csv-duplicate-remover/).

## Abrir un archivo BibTeX en Excel o Google Sheets

Exporta tu biblioteca desde Zotero o JabRef como archivo `.bib` en UTF-8 o usa la bibliografía de un proyecto LaTeX. Suelta el archivo aquí, comprueba la vista previa y descarga el CSV. Impórtalo con una coma como separador. Configura las columnas de identificadores como texto para conservar los ceros iniciales.

Cada entrada se convierte en una fila en el orden original. Las claves de cita repetidas permanecen en filas separadas. El conversor funciona en el navegador y admite archivos de hasta 10 MiB y tablas de hasta un millón de celdas.

## ¿Qué ocurre con los campos BibTeX?

Para una entrada que empieza por `@article{parks2024,`, las dos primeras columnas son `citation_key` con el valor `parks2024` y `entry_type` con el valor `article`. Los nombres de campo pasan a ser encabezados en minúsculas. Un campo como `author = {Lee, Kim and Costa, Ana}` se convierte en una celda con **Lee, Kim and Costa, Ana**. Los campos ausentes quedan vacíos.

Se eliminan las llaves o comillas exteriores de los valores simples. Las llaves internas, los comandos LaTeX, los nombres de macros y las expresiones unidas con `#` se conservan como texto. El conversor omite los comentarios, las definiciones `@string` y los bloques `@preamble`. No expande macros ni hereda campos de otras entradas. Un apóstrofo inicial protege el texto que una hoja de cálculo podría interpretar como fórmula.

## Revisar referencias para una revisión bibliográfica

Filtra por año o palabras clave, añade una columna para las decisiones de selección y usa el [eliminador de duplicados CSV](../csv-duplicate-remover/) para comprobar los DOI repetidos. Revisa las notas y rutas de archivos adjuntos antes de compartir. Conserva la bibliografía original para las citas.

Para exportaciones RIS, usa el [conversor de RIS a CSV](../ris-to-csv-converter/). Para crear una lista de referencias con formato, usa el [conversor de bibliografía](../bibliography-converter/).

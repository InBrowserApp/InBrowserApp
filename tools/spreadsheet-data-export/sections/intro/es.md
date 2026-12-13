## Exporta una hoja de cálculo a un formato portátil

Abre un archivo .xlsx, .xlsm, .xltx o .xltm o .numbers local o suéltalo en el exportador. Elige una hoja de cálculo por su nombre original, incluidas las hojas ocultas, y selecciona CSV, TSV, JSON o Markdown. Previsualiza el resultado, cópialo o descarga un archivo UTF-8 cuyo nombre incluya el del libro y el de la hoja de cálculo. Reemplazar o cerrar el archivo cancela el trabajo pendiente y elimina los resultados anteriores disponibles para descargar. El Visor de hojas de cálculo también ofrece la opción Exportar hoja de cálculo para la hoja actual.

El rango de celdas predeterminado es el rectángulo más pequeño que contiene valores guardados o fórmulas. Las celdas y filas vacías dentro de ese rectángulo permanecen en el resultado. Puedes introducir otro rango, como A1:D20, y elegir Aplicar rango. Una hoja vacía produce un archivo de texto vacío o una matriz JSON vacía, a menos que elijas un rango explícitamente.

## Convertir Apple Numbers a CSV

Abre un archivo `.numbers` sin cifrar de Numbers 3 o posterior. Cada tabla aparece por separado con los nombres de su hoja y tabla. Por ejemplo, una hoja de presupuesto con tablas de ingresos y gastos produce dos archivos CSV al descargar todas las tablas en un ZIP. Para copiar una tabla, selecciónala en la lista y mantén CSV seleccionado. También puedes introducir un rango menor, como `A1:D20`.

Las fechas con formato incluyen la hora. Las duraciones se expresan en días, por lo que 12 horas son 0,5 días. Las fórmulas usan resultados guardados. El CSV omite el diseño original, los gráficos y los estilos. Para mantener varias tablas juntas en un libro, usa el [conversor de Numbers a Excel](../numbers-to-xlsx-converter/).

## Exporta todas las hojas de Excel a CSV en un ZIP

Abre un libro con varias hojas y elige **Descargar todas las hojas en CSV (ZIP)**. El ZIP contiene un CSV por hoja, con el nombre de su pestaña. Por ejemplo, un libro con las pestañas January y February genera `January.csv` y `February.csv` en una sola descarga. Se sustituyen los caracteres que no se pueden usar en nombres de archivo y se numeran los nombres que coinciden.

El ZIP incluye las hojas ocultas y vacías. Cada CSV usa el rango de datos predeterminado de su hoja, con valores de celda formateados y texto en UTF-8. Para exportar solo una parte de una hoja o elegir otro formato o modo de valores, usa los controles de exportación de esa hoja.

## Elige cómo se representan los valores y los encabezados

El texto con formato sigue los formatos numéricos compatibles y conserva las fechas tal como se muestran y los formatos numéricos con ceros iniciales cuando están disponibles. Los formatos que dependen de la configuración regional pueden diferir de Excel. Los valores almacenados conservan los números y los booleanos; las fechas siguen siendo números de serie del libro, sin adquirir una zona horaria. Las celdas de texto conservan su texto en ambos modos. Las fórmulas usan sus resultados guardados sin recalcularse. Si falta un resultado guardado, la celda queda en blanco y aparece un aviso en la interfaz. Los errores de la hoja de cálculo permanecen como cadenas legibles, como #DIV/0!.

CSV y TSV entrecomillan los campos que contienen separadores, comillas o saltos de línea. JSON es una matriz que contiene una matriz por fila: la primera fila permanece en los datos, los encabezados duplicados o vacíos no se convierten en claves de objetos y las celdas vacías usan null. Markdown puede tratar la primera fila como encabezado o añadir un encabezado vacío sobre todas las filas de datos. La puntuación de Markdown, el HTML, las barras verticales y los saltos de línea de las celdas se escapan o se representan de forma segura. Importa las columnas como texto cuando necesites conservar identificadores como `00123` o cadenas que empiezan por `=`. Las descargas usan UTF-8 sin marca de orden de bytes; elige UTF-8 al importar en otra aplicación.

## Procesamiento local y compatibilidad

Tu libro permanece en este navegador y la herramienta no lo sube ni lo guarda. Las macros, los scripts y las conexiones de datos externas no se ejecutan ni se actualizan. Las filas y columnas ocultas se incluyen en el rango seleccionado. Las celdas combinadas no se expanden en valores repetidos. Los gráficos, las imágenes, los comentarios y los estilos del libro no forman parte de estos formatos de texto.

Los libros cifrados, dañados o no compatibles muestran un error claro. Las exportaciones grandes pueden superar la memoria disponible del navegador. Esta herramienta exporta los datos guardados; no edita el libro ni garantiza que otra aplicación de hojas de cálculo interprete los campos de texto sin formato de la misma manera.

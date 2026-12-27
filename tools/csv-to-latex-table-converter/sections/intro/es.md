## Cómo pasar de CSV o Excel a una tabla LaTeX

Pega CSV o celdas de Excel o de Hojas de cálculo de Google, o abre un archivo CSV o TSV en UTF-8. Se detectan comas, tabulaciones, puntos y comas y barras verticales. Si el número de columnas no coincide, selecciona el delimitador. Si tienes un libro completo, [exporta primero una hoja a CSV](../spreadsheet-data-export/).

La alineación se aplica a todas las columnas. Con los encabezados activados, la primera fila aparece en negrita con una línea debajo. Pega el resultado en el cuerpo del documento o guárdalo como `table.tex` e inclúyelo con `\input{table.tex}`. El archivo solo contiene un fragmento `tabular`. Para añadir título o numeración, colócalo en un entorno `table`.

## ¿Qué ocurre con los caracteres especiales?

La fila de datos `"Research & development",25%` se convierte en `Research \& development & 25\% \\`. El primer signo & se imprime como texto y el segundo separa las columnas. Al leer el CSV se eliminan las comillas que delimitan los campos. Se conservan los ceros iniciales de valores como `0012`.

El signo de dólar, el guion bajo y la barra inversa se tratan como texto. Los saltos de línea entre comillas se convierten en espacios. Añade las fórmulas después. Para varios idiomas, usa un compilador y fuentes compatibles, como XeLaTeX con una fuente adecuada.

## ¿Líneas estándar o booktabs?

La opción predeterminada usa `\hline` sin paquetes adicionales. Para dar más espacio a las líneas y variar su grosor como en los artículos científicos, activa **booktabs** y añade `\usepackage{booktabs}` antes de `\begin{document}`. El código incluye `\toprule` arriba, `\midrule` bajo los encabezados y `\bottomrule` abajo.

El texto largo no se ajusta automáticamente ni se divide la tabla entre páginas. Elimina columnas innecesarias en el [editor de CSV](../csv-editor/) y revisa el resultado en tu documento o en la [vista previa de LaTeX](../latex-previewer/).

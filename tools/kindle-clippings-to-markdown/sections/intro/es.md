## Exportar subrayados y notas de Kindle a Markdown

Si tu Kindle guarda un archivo `My Clippings.txt`, conéctalo por USB y busca en la carpeta documents. Copia el archivo al ordenador y ábrelo aquí. El nombre puede variar según el idioma del dispositivo. También puedes empezar pegando algunas entradas completas.

Elige un libro o mantén todos seleccionados. Copia el Markdown en una nota o guarda el archivo `.md` en una bóveda de Obsidian. Para comprobar el resultado renderizado, pégalo en la [vista previa de Markdown](/es/tools/markdown-previewer/).

## Cómo se agrupan las entradas

Cada bloque empieza con la línea del libro, seguida de una línea que comienza por un guion y suele contener una posición y una fecha. Diez signos de igual (`==========`) separan las entradas. Por ejemplo, un recorte titulado `Field Notes (A. Reed)` con el texto `Look for the tide line.` produce el encabezado `## Field Notes (A. Reed)`, los metadatos originales como elemento de lista y la cita `> Look for the tide line.`.

La línea completa del libro, incluido el autor si aparece, identifica el grupo. Los libros aparecen en el orden en que se encuentran por primera vez. Dentro de cada libro se conservan el orden del archivo, las entradas repetidas y los marcadores sin texto. Los metadatos permanecen en su idioma original, por lo que cambiar el idioma del dispositivo no exige traducir fechas ni posiciones.

## Por qué puede faltar un subrayado

Comprueba primero el archivo de origen. Puede ser anterior a tus últimos subrayados o contener un aviso del límite de recortes de la editorial. El conversor solo lee este archivo local y no puede recuperar texto ausente ni sincronizar tu cuenta de Amazon. Un cuaderno exportado como HTML o una tabla CSV usa otro formato.

Si a un bloque le falta el título o la línea de metadatos, comprueba los números de bloque indicados en el archivo original. Cuenta los bloques no vacíos a partir de 1. Los signos de puntuación de Markdown se escapan cuando es necesario para evitar que el texto se convierta en formato. Revisa las notas privadas antes de compartir un archivo o [convertirlo a PDF](/es/tools/markdown-to-pdf-converter/).

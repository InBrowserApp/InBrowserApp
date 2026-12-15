## Cómo extraer enlaces de un texto

Pega una conversación, un boletín o unas notas en Markdown en **Texto original**. El extractor de URL muestra las direcciones web en el orden en que aparecen, una por línea. Funciona en el navegador sin abrir los enlaces. Si editas el texto, la lista se actualiza al instante.

Por ejemplo, de `Lee [la guía](https://example.org/guide).` se extrae `https://example.org/guide`. Si la dirección vuelve a aparecer, cuenta como otra coincidencia. Con la opción **Eliminar duplicados** activada, la lista solo muestra la primera coincidencia. Desactiva la opción para conservar todas las repeticiones, por ejemplo, si quieres comprobar cuántas veces se cita una fuente.

## ¿Qué direcciones se incluyen?

El extractor busca direcciones que empiezan por `http://`, `https://` o `www.`. Omite las direcciones de correo electrónico, las rutas relativas como `/guide` y los dominios sin prefijo como `example.org`. Al copiar desde una página web, incluye las direcciones completas. Si solo pegas el texto de un enlace, como «Leer más», no habrá ninguna URL que extraer.

Por lo general, el extractor descarta los signos de puntuación que rodean la dirección y los paréntesis o corchetes de cierre sin su correspondiente signo de apertura. Conserva los paréntesis que forman parte del enlace, como en `https://example.org/wiki/Paris_(Texas)`. En un texto sin formato, el final de una URL puede ser ambiguo. Si un punto o un signo de interrogación final forma parte de la dirección, compárala con el original antes de usar la lista.

## Copiar enlaces o guardar un archivo de texto

Pulsa **Copiar** para enviar la lista al portapapeles y pegarla en una hoja de cálculo o en un documento. Con **Descargar TXT** guardas la misma lista en un archivo de texto UTF-8. El texto original se mantiene intacto en ambos casos.

El extractor conserva cada dirección tal como está escrita, incluidos los parámetros de consulta y el fragmento. Por ejemplo, `www.example.org/news?id=7#today` conserva tanto el identificador del artículo como la sección. Si dos direcciones difieren en las mayúsculas o minúsculas, en los parámetros o en una barra final, cuentan como enlaces distintos.

Para quitar las etiquetas de campaña de los enlaces que empiezan por `http://` o `https://`, usa [Eliminar parámetros de seguimiento de URL](/es/tools/url-tracking-cleaner/). Las direcciones que empiezan por `www.` se mantienen intactas. Para examinar una URL completa, abre el [Analizador y Constructor de URL](/es/tools/url-parser-builder/).

## Cómo exportar entradas de WordPress a Markdown

En el escritorio de WordPress, abre **Herramientas → Exportar**. Selecciona todo el contenido, las entradas o las páginas y descarga la exportación. WordPress llama **WXR** (WordPress eXtended RSS) a este formato XML. Si recibes un ZIP, descomprímelo y abre un solo XML cada vez. Para sitios grandes, exporta las entradas por intervalos de fechas.

Busca por título para ver el código Markdown de una entrada o página. Cópialo, descarga un archivo `.md` o guarda todos los archivos convertidos en un ZIP. La búsqueda solo cambia la lista de la vista previa.

## ¿Qué contiene cada archivo?

La cabecera YAML guarda el título, el tipo de contenido, el slug original, la fecha de publicación, las categorías y las etiquetas cuando están disponibles. Por ejemplo, una entrada con el slug `river-walk` podría convertirse en `1-river-walk.md`. El prefijo numérico distingue los archivos con el mismo slug.

El conversor transforma los encabezados, listas, énfasis, enlaces y código del contenido guardado. Un encabezado como `<h2>Ruta</h2>` se convierte en `## Ruta`. Revisa a mano los shortcodes, los bloques personalizados, las tablas y el contenido incrustado. El conversor no puede ejecutar plugins de WordPress ni reproducir un tema.

## ¿Qué queda fuera del ZIP?

Solo se incluyen las entradas y páginas publicadas sin contraseña. Los borradores, las entradas privadas, los adjuntos y los tipos de contenido personalizados cuentan como elementos omitidos. Se excluyen los comentarios, las contraseñas y los campos personalizados.

Los enlaces a imágenes siguen apuntando a sus ubicaciones originales. Haz una copia de seguridad de los archivos multimedia por separado antes de cerrar el sitio. Revisa el Markdown y los enlaces antes de publicarlo o abrirlo en un visor que cargue imágenes remotas. Usa el [comprobador de enlaces locales en Markdown](/es/tools/markdown-local-link-checker/) después de mover los archivos o el [conversor de HTML a Markdown](/es/tools/html-to-markdown-converter/) para un solo fragmento HTML.

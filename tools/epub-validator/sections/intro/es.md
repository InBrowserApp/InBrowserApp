## Comprueba un EPUB antes de compartirlo o publicarlo

Elige un archivo `.epub` o arrástralo al área de carga para comprobar su estructura y su contenido en el navegador. El validador admite EPUB 2 y EPUB 3 y revisa el contenedor ZIP, los metadatos del paquete, el orden de lectura, la navegación y las referencias a recursos como las imágenes. Puedes comprobar un manuscrito inédito sin subir el libro.

## Cómo leer el informe de validación

Atiende primero los errores fatales y los demás errores. Después, revisa las advertencias. Cada mensaje incluye un código y una descripción, además del archivo, la línea y la columna si el validador puede localizarlos. Los detalles del diagnóstico aparecen en inglés. Por ejemplo, si un mensaje señala una referencia a una imagen en `chapter.xhtml`, abre ese capítulo y comprueba la ruta de la imagen.

Descarga el informe completo en JSON para compartirlo con tu equipo editorial o guardar un registro de la comprobación. Una vez hechas las correcciones en tu editor de libros electrónicos, usa **Comprobar otro EPUB** para verificar la versión revisada.

## Prepara un EPUB para su distribución

Un informe sin incidencias sirve como primera comprobación. Esta herramienta usa EPUBCheck-TS, una implementación que se ejecuta en el navegador. Para verificar formalmente la conformidad, ejecuta el [EPUBCheck oficial del W3C](https://www.w3.org/publishing/epubcheck/) y consulta los requisitos de tu distribuidor. La validación comprueba el formato EPUB. Abre el libro en el [lector de EPUB](/es/tools/epub-reader/) para revisar la maquetación y el orden de lectura, y comprueba la accesibilidad por separado.

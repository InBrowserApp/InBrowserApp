## Cómo extraer enlaces de un PDF

Elige un PDF para ver las direcciones web detrás de textos e imágenes pulsables. Busca un dominio o parte de una ruta para filtrar la lista. Copia una URL, todas las coincidencias con una dirección por línea o descarga las URL y sus páginas como CSV. La copia y la exportación incluyen coincidencias que no se ven en la lista.

Un informe podría enlazar las palabras «Leer el estudio» en las páginas 2 y 7 a `https://example.org/study`. El extractor muestra esa dirección una vez con ambas páginas. Las páginas se cuentan desde 1 en el orden del archivo, incluida la portada. Las etiquetas impresas pueden ser distintas.

## ¿Qué enlaces aparecen en la lista?

La herramienta lee destinos HTTP y HTTPS de anotaciones de enlace PDF. El lector puede normalizar direcciones, por ejemplo añadiendo una barra final a un dominio. Las cadenas de consulta y fragmentos distintos como `#results` permanecen separados. Se excluyen saltos internos, marcadores, enlaces de correo y números de teléfono.

Algunos visores convierten automáticamente direcciones impresas en texto pulsable. Si el PDF solo contiene el texto, usa [Extraer texto de PDF](../pdf-text-extractor/) y después [Extraer URL de texto](../url-extractor/). Un escaneo sin capa de texto puede necesitar primero [OCR de PDF](../pdf-ocr/).

## Revisa los destinos antes de compartir

Compara las direcciones con las etiquetas visibles antes de publicar un folleto o enviar un informe. El PDF permanece en tu navegador. La herramienta muestra los enlaces como texto sin abrirlos ni comprobar si funcionan. Revisa los dominios desconocidos y elimina tokens de acceso privados de las listas que compartas.

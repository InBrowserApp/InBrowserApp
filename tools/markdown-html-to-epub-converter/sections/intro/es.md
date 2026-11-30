## Convierte un manuscrito Markdown o HTML en un libro electrónico

Pega un borrador en Markdown o HTML, o abre un archivo `.md`, `.markdown`, `.html` o `.htm` codificado en UTF-8. Puedes indicar el título, el autor y el idioma del libro. Selecciona **Convertir a EPUB** y descarga el libro. El manuscrito permanece en tu dispositivo durante todo el proceso.

## Usa encabezados y metadatos del libro

El convertidor toma los encabezados del nivel superior de la estructura del manuscrito y crea un capítulo por cada encabezado del nivel más alto que encuentre. Por ejemplo, dos encabezados Markdown que empiezan por `#` dan lugar a dos capítulos. Los encabezados subordinados con `##` se quedan dentro de esos capítulos. Se conserva el texto anterior al primer encabezado de capítulo. El EPUB incluye un índice para saltar directamente a cada capítulo.

Si dejas el campo de título en blanco, el convertidor usa el título del HTML o el primer encabezado. Para el idioma del libro, introduce una etiqueta como `en` o `zh-CN`. Los documentos HTML también pueden indicar el idioma mediante el atributo `lang`.

## Qué se conserva en el EPUB

El EPUB usa una maquetación adaptable que se ajusta al tamaño de pantalla y al tamaño de letra elegido. Conserva el formato de texto habitual, las listas, las tablas, los bloques de código, los enlaces a encabezados existentes y las imágenes incrustadas compatibles. Quedan fuera las imágenes enlazadas en el disco o en la web, los estilos personalizados, los scripts y el contenido multimedia. Si se omite una imagen, su texto alternativo se conserva cuando está disponible.

Abre el libro en el [Lector de EPUB](/es/tools/epub-reader/) para comprobar el orden de los capítulos y la maquetación. Usa el [Validador de EPUB](/es/tools/epub-validator/) para revisar la estructura del libro antes de compartirlo.

## Cómo eliminar etiquetas HTML

Pega el código HTML de un CMS, una plantilla de correo o una página web, o abre un archivo local UTF-8 `.html` o `.htm`. El texto sin formato se actualiza mientras editas. Cópialo en una nota o formulario o descarga un archivo TXT UTF-8. Si copiaste una selección con formato de una página web, usa el [limpiador de texto enriquecido](/es/tools/rich-text-cleaner/).

El conversor elimina etiquetas y decodifica referencias de caracteres. Por ejemplo, `<p>A &amp; <strong>B</strong></p>` se convierte en **A & B**. Los párrafos permanecen separados, `<br>` inicia una línea nueva y las listas conservan viñetas o números. Las tabulaciones separan las celdas de tablas sencillas. Un bloque `<pre>` conserva sus espacios y saltos de línea.

## Cómo conservar las direcciones de los enlaces

Por defecto, `<a href="/map">Map</a>` se convierte en **Map**. Activa **Incluir URL de enlaces** para obtener `Map (/map)`. Las direcciones relativas siguen siendo relativas. Las imágenes aportan su texto alternativo cuando está disponible. Para conservar encabezados y énfasis como formato, usa el [conversor de HTML a Markdown](/es/tools/html-to-markdown-converter/).

## ¿Por qué puede diferir el texto de la página web?

El navegador analiza el código localmente sin mostrar la página, ejecutar scripts ni solicitar recursos enlazados. Omite scripts, estilos, metadatos del documento y elementos con el atributo `hidden`. No se evalúan reglas CSS, por lo que puede aparecer texto oculto por una hoja de estilos. El contenido cargado después por JavaScript puede faltar. Trata el resultado como texto sin formato, ya que un ejemplo codificado como `&lt;b&gt;` se convierte en un `<b>` literal.

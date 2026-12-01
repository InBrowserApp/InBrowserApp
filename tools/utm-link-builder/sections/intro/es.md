## Genera un enlace UTM para una campaña

Pega la URL de destino y completa los datos de la campaña. Selecciona **Copiar URL** para añadir el enlace generado a un boletín, un anuncio o una publicación en redes sociales. Elige **Usar ejemplo** para ver una URL con un parámetro de consulta y un fragmento ya incluidos.

## Elige los parámetros de campaña

Google Analytics recomienda usar `utm_source` para el origen de la visita, `utm_medium` para el canal y `utm_campaign` para el nombre de la campaña. Para un boletín, podrías usar `newsletter`, `email` y `spring_launch`. Añade un ID de campaña o una plataforma de origen si los usas en tus informes. Usa `utm_term` para una palabra clave de pago y `utm_content` para distinguir enlaces o variantes de un anuncio. [Guía de Google Analytics sobre URLs de campaña](https://support.google.com/analytics/answer/10917952)

## Conserva los parámetros de consulta y los fragmentos

El generador sustituye una etiqueta UTM cuando rellenas su campo correspondiente. Los campos en blanco conservan las etiquetas existentes. Por ejemplo, una URL que termina en `?category=shoes#featured` conserva la categoría y el fragmento al añadir las etiquetas de campaña. Los espacios y los caracteres no ASCII se codifican en la URL resultante.

## Usa nombres de campaña coherentes

Analytics puede registrar `Newsletter` y `newsletter` como valores distintos. Mantén la misma ortografía y el mismo uso de mayúsculas en todos los enlaces. Para comparar distintas ubicaciones dentro de una campaña, conserva su nombre y cambia el valor de contenido. Por ejemplo, usa `header_button` y `footer_link`.

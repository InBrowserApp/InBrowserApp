## Cómo convertir una exportación de DeepSeek a Markdown

Abre el ZIP que recibiste al exportar tus datos de DeepSeek. También puedes abrir los archivos JSON de uno en uno. En las exportaciones recientes, elige una conversación dentro de `chat_sessions`. El archivo `chat_session_index.json` contiene la lista de conversaciones, pero no los mensajes. En las exportaciones antiguas, elige `conversations.json`.

Busca por título y selecciona una conversación para ver el Markdown como texto sin formato. Puedes copiarlo o guardar un archivo **.md**. El botón ZIP descarga **todas las conversaciones legibles**, incluso si hay una búsqueda activa. Los nombres de archivo llevan un número para distinguir las notas con el mismo título.

## ¿Qué respuestas aparecen en la nota?

La nota empieza con el título de la conversación. A continuación, los encabezados separan tus preguntas de las respuestas de DeepSeek. Se conservan las listas y los delimitadores de los bloques de código originales. Se excluyen los bloques de razonamiento, los resultados de búsquedas web, las llamadas a herramientas y los archivos adjuntos.

Si pediste dos versiones de un itinerario, la nota solo incluye la rama seleccionada en la exportación. El conversor sigue los enlaces a los mensajes anteriores a partir de `current_message_id` o `current_node`. Si no hay selección, solo admite una secuencia posible. Omite las secuencias ambiguas o incompletas y las conversaciones sin texto legible. Conserva la exportación original para consultar las demás respuestas y los archivos.

## Límites y privacidad

Todo se procesa en tu navegador. Cada archivo JSON puede ocupar hasta 64 MiB y el total admite hasta 256 MiB de JSON y 10.000 conversaciones. Si el ZIP contiene otro archivo comprimido, usa el [visor de archivos comprimidos](../archive-viewer/) para localizar las conversaciones.

La vista previa no carga imágenes ni enlaces externos. Revisa la información confidencial y las referencias externas antes de compartir la nota o abrirla en otra aplicación. Para imprimirla, usa el [conversor de Markdown a PDF](../markdown-to-pdf-converter/).

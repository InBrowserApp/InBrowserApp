## Cómo convertir el historial de ChatGPT a Markdown

Solicita una exportación de datos en ChatGPT desde **Configuración → Controles de datos → Exportar datos**. Descarga el archivo desde el correo cuando esté listo. Abre aquí el ZIP o extráelo y selecciona `conversations.json`. Si la exportación está dividida en archivos como `conversations-000.json` y `conversations-001.json`, selecciona juntos los archivos JSON.

Busca una conversación por título. Copia su Markdown o guarda un archivo **.md** individual. La descarga ZIP incluye **todas las conversaciones legibles** de los archivos abiertos, incluso con una búsqueda activa. Cada nota lleva un número en el nombre del archivo para mantener separados los chats con el mismo título.

## Qué contienen las notas

Cada nota comienza con el título de la conversación, seguido de encabezados para tus mensajes y las respuestas de ChatGPT. Se conservan las listas, enlaces y bloques de código delimitados de Markdown en el texto. La vista previa muestra texto sin formato para que los enlaces y las imágenes incrustadas no se carguen aquí. Revisa el contenido sensible y los enlaces externos antes de abrir una nota en otra aplicación o compartirla.

Editar una pregunta o regenerar una respuesta puede crear varias ramas. Por ejemplo, si pediste dos versiones de un itinerario, la nota sigue la rama seleccionada al exportar. No combina las dos versiones. Si falta el mensaje activo, el conversor acepta una única ruta inequívoca. Las cadenas rotas, los chats ambiguos y las conversaciones sin texto visible se cuentan como omitidos.

## Límites de la exportación

El conversor lee el texto del usuario y del asistente. Omite mensajes ocultos, llamadas a herramientas, adjuntos y datos de imagen. Algunas marcas de citas de ChatGPT pueden permanecer como texto. Conserva el archivo original si necesitas los archivos o las respuestas alternativas.

Cada archivo JSON admite hasta 64 MiB, con 256 MiB de JSON de conversaciones y 10.000 conversaciones por lote. Si un ZIP contiene otro ZIP, usa primero el [visor de archivos comprimidos](../archive-viewer/) para localizar los archivos de conversaciones. Para imprimir una nota guardada, ábrela en el [conversor de Markdown a PDF](../markdown-to-pdf-converter/).

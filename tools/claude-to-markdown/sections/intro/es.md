## Cómo convertir una exportación de Claude a Markdown

En Claude para web o escritorio, abre **Configuración → Privacidad** y solicita una exportación de datos. Descarga el ZIP del correo cuando esté listo. Ábrelo aquí o extráelo y selecciona solo `conversations.json`. Los registros de sesión de Claude Code y los enlaces de chats compartidos usan otro formato.

Si solo recibes `manifest.json`, descarga los ZIP desde los enlaces de ese archivo. Abre cada ZIP por separado y extrae las notas en carpetas distintas para evitar que se sobrescriban los archivos con el mismo nombre.

Busca por título, selecciona una conversación y copia su Markdown o guarda un archivo **.md**. El ZIP descargado incluye todos los chats legibles, aunque haya una búsqueda activa. Los nombres numerados separan chats con el mismo título. Para usar las notas en Obsidian, extrae el ZIP en una carpeta de tu bóveda.

## ¿Qué aparece en cada nota?

Una conversación llamada «Plan del jardín» comienza con `# Plan del jardín`. Tus mensajes y las respuestas de Claude aparecen bajo encabezados distintos, en el orden de la exportación. Se conservan listas, saltos de línea y bloques de código del texto. Si hay varias versiones de una respuesta, pueden aparecer juntas; el conversor no reconstruye una rama seleccionada.

Los bloques de texto tienen prioridad sobre el campo antiguo de texto sin formato para evitar duplicados. Se omiten conversaciones sin mensajes legibles. Conserva la exportación original si necesitas adjuntos, imágenes, actividad de herramientas u otros datos fuera de la transcripción.

## Privacidad y límites de archivos

El procesamiento permanece en este navegador. La vista previa muestra Markdown como texto sin formato y no carga imágenes enlazadas. Otra aplicación puede seguir enlaces externos o mostrar HTML incrustado. Revisa los datos privados y enlaces antes de importar o compartir una nota.

El límite es de **64 MiB para el JSON descomprimido** y **10.000 conversaciones**. Usa el [visor de archivos](../archive-viewer/) para localizar el JSON si hace falta. Para una exportación de OpenAI, usa [ChatGPT to Markdown](../chatgpt-to-markdown/). Para imprimir una nota, prueba [Markdown to PDF](../markdown-to-pdf-converter/).

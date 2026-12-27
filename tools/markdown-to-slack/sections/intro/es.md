## Dar formato a una notificación de una aplicación de Slack

Pega Markdown de una nota de versión, incidencia o informe. Copia el texto mrkdwn para un campo de la API de Slack que lo admita, o elige **Sección JSON** para una sola sección de Block Kit. Añade ese objeto al array `blocks` de tu carga útil. El convertidor funciona localmente. No publica mensajes ni abre enlaces.

Slack usa distintos formatos según el contexto. El editor de mensajes puede mostrar literalmente la sintaxis de la API. Si tu aplicación ya usa un [bloque Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), puede aceptar Markdown estándar directamente.

## ¿Qué cambia en mrkdwn?

- `**Ready**` se convierte en `*Ready*`. Los títulos se convierten en líneas en negrita, la cursiva usa guiones bajos y el tachado usa una virgulilla a cada lado.
- `[Docs](https://example.org/guide)` se convierte en `<https://example.org/guide|Docs>`. Los enlaces HTTP, HTTPS y mailto usan la sintaxis de Slack. Los enlaces relativos necesitan una URL absoluta para poder pulsarlos.
- Las listas usan viñetas, números o símbolos de tarea. Las tablas se convierten en texto sin formato dentro de un bloque de código. Las imágenes usan su texto alternativo y enlace. El HTML sin procesar se muestra como texto.

El convertidor escapa los caracteres literales `&`, `<` y `>` para que un texto como `<@U123>` no se convierta en una mención manual. Slack no tiene un equivalente exacto para todas las funciones de Markdown. Comprueba el énfasis anidado, los caracteres de formato literales y el código que contiene acentos graves antes de enviar.

## ¿Qué longitud puede tener una sección?

Un [bloque section](https://docs.slack.dev/reference/block-kit/blocks/section-block/) admite hasta 3.000 caracteres de texto. El contador mide el mrkdwn convertido, incluidas las secuencias de escape, antes de codificarlo en JSON. La opción JSON establece `verbatim` en `true` para limitar el análisis automático. Consulta el [formato de texto de Slack](https://docs.slack.dev/messaging/formatting-message-text/) para más información.

Para un mensaje más largo, divide el Markdown entre párrafos. Usa el [convertidor de Markdown a texto](/es/tools/markdown-to-text-converter/) para obtener texto sin formato o revisa el código fuente en el [visor de Markdown](/es/tools/markdown-previewer/).

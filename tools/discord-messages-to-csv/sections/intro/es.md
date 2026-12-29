## Exportar mensajes de Discord a una hoja de cálculo

Solicita tus datos en **Datos y privacidad** de Discord e incluye mensajes. Descarga el ZIP del correo de Discord. La [guía de Discord](https://support.discord.com/hc/es/articles/360004957991) explica la solicitud y las carpetas. Elige el ZIP o abre el `messages.json` de un canal. Revisa la vista previa y descarga el CSV UTF-8. Los archivos se leen en el navegador; el conversor no inicia sesión en Discord ni abre enlaces de adjuntos.

## Contenido de cada fila CSV

El paquete contiene tus mensajes enviados en servidores, grupos y mensajes directos, pero no los eliminados ni las respuestas ajenas. Se conservan fechas, texto y saltos de línea; los enlaces de adjuntos pueden caducar. `Messages/c123456789012345678/messages.json` proporciona el ID de canal `123456789012345678`; un JSON independiente deja ese campo vacío. Importa ambas columnas de ID como **texto** en Excel o Google Sheets para evitar redondeos. Un apóstrofo protege las celdas que comienzan con caracteres de fórmula.

## Límites y privacidad

Usa el formato JSON actual; no se admiten paquetes antiguos con solo transcripciones CSV. Límites: 512 MiB por ZIP o en total, 32 MiB por archivo de mensajes y 500.000 mensajes. El CSV puede contener conversaciones privadas y enlaces. Revísalo con el [editor CSV](../csv-editor/) u [oculta columnas](../csv-column-redactor/) antes de compartirlo.

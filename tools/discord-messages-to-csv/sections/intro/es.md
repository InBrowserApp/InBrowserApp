## ¿Qué mensajes de Discord puedo exportar?

Tu [paquete de datos de Discord](https://support.discord.com/hc/es/articles/360004957991) contiene los mensajes que **enviaste tú** en conversaciones directas, chats de grupo y canales de servidores. Solicítalos en Ajustes de usuario → Datos y privacidad. Faltan las respuestas de otras personas y los mensajes que eliminaste, por lo que no se puede reconstruir la conversación completa.

## Combinar canales o exportar uno solo

Abre el ZIP para combinar las carpetas de los canales. Solo se leen los archivos JSON con mensajes. Para un canal, extrae su archivo `messages.json` y ábrelo por separado. Los paquetes antiguos con `messages.csv` ya están en formato CSV y el conversor no los procesa.

Límites: 512 MiB por ZIP o en total, 32 MiB por archivo de mensajes y 500.000 mensajes.

Cada fila conserva la fecha y hora originales, el ID del mensaje, el texto y los enlaces a los adjuntos. Para un mensaje de `Messages/c123456789012345678/messages.json`, la columna `channel_id` contiene `123456789012345678`. Si abres el JSON por separado, falta la información de la carpeta y esa columna queda vacía. Los enlaces pueden caducar. El CSV los incluye sin descargar los adjuntos.

## Conservar los ID largos en Excel

Elige **Datos → Desde texto/CSV** y asigna el tipo **Texto** a ambas columnas de ID antes de cargar los datos. Al abrir el CSV directamente, Excel puede redondear los ID de más de 15 dígitos. El archivo UTF-8 usa comas como separadores y comillas para conservar los saltos de línea. Un apóstrofo inicial protege las celdas que podrían interpretarse como fórmulas.

Filtra por canal en el [editor de CSV](../csv-editor/). Antes de compartir un extracto, revisa si hay datos privados en el texto y [elimina las columnas sensibles](../csv-column-redactor/), como la de enlaces a los adjuntos.

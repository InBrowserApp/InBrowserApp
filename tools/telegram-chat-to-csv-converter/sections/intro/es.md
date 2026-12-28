## ¿Cómo exportar un chat de Telegram a CSV?

En Telegram Desktop, abre la conversación, usa el menú de tres puntos y elige **Exportar chat**. Selecciona JSON como formato. Puedes desmarcar los archivos multimedia si solo necesitas texto. Al terminar la exportación, abre aquí `result.json`.

Si la exportación de tu cuenta contiene varias conversaciones en `chats.list`, elige un chat. La vista previa y la descarga incluyen solo esa conversación. Abre el archivo UTF-8 en el [editor CSV](/es/tools/csv-editor/) o [convierte el CSV a Excel](/es/tools/csv-to-xlsx-converter/).

## ¿Qué contiene cada fila?

Un mensaje puede contener texto simple y fragmentos con formato. Por ejemplo, `["Meet at ", {"type":"bold","text":"10"}]` se convierte en `Meet at 10` en una celda. El CSV conserva saltos de línea y texto visible de enlaces. Omite el formato y nunca descarga archivos enlazados.

Cada fila incluye identificadores del chat y mensaje, fecha original, remitente, texto y cualquier identificador de respuesta o ruta de archivo multimedia. Los eventos de servicio registran actor y acción. Una foto sin pie puede tener ruta pero no texto. Las fechas se conservan sin convertir la zona horaria.

## ¿Por qué se omiten algunos registros?

Se omiten entradas sin identificador de mensaje o fecha, o con un tipo no reconocido. La hoja excluye la libreta de contactos, pero nombres, identificadores y rutas pueden identificar a personas. [Oculta columnas sensibles](/es/tools/csv-column-redactor/) antes de compartir. Los valores que podrían ejecutarse como fórmulas reciben un apóstrofo inicial.

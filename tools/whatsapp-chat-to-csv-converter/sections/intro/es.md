## Exportar un chat de WhatsApp a Excel o Google Sheets

En Android, abre el chat individual o de grupo, toca el menú de tres puntos y elige **Más → Exportar chat**. En iPhone, toca el nombre del contacto o del grupo en la parte superior del chat y elige **Exportar chat**. Si solo quieres guardar los mensajes, elige **Sin archivos** (sin contenido multimedia) y guarda el archivo donde puedas encontrarlo. Consulta los pasos en el [Centro de ayuda de WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Revisa la vista previa y descarga el CSV. En Excel, usa **Datos → Desde texto/CSV**, selecciona UTF-8 y la coma como delimitador. En Google Sheets, importa el CSV como archivo. Importa las columnas de remitente y mensaje como texto para conservar teléfonos y ceros iniciales.

## Qué contiene cada fila

El CSV usa cuatro encabezados fijos. Un mensaje de Alex a las 09:30 del 14 de mayo de 2026 produce estos valores.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Las horas conservan la hora local de la exportación. Si una fecha como `04/05/2026` es ambigua, elige antes de descargar el orden de fecha del teléfono original. Compara las primeras filas con el chat.

Los saltos de línea de un mensaje permanecen en una celda. Los avisos del sistema sin remitente dejan esa celda vacía. El texto que podría iniciar una fórmula recibe un apóstrofo inicial. Usa el [editor CSV](../csv-editor/) para revisar las filas o [ocultar columnas](../csv-column-redactor/) antes de compartir.

## ¿Qué archivos puedo convertir?

Procesa una conversación exportada a la vez. Un ZIP puede incluir archivos multimedia, pero el convertidor solo lee el texto del chat. Las referencias a adjuntos siguen siendo texto. No puede abrir copias cifradas ni recuperar mensajes eliminados. Los formatos de fecha poco habituales y los encabezados de mensajes pegados pueden afectar la agrupación de líneas.

La conversión se realiza en el navegador. El archivo descargado puede contener mensajes privados y números de teléfono. Para buscar en la conversación o imprimir un fragmento, abre el [visor de chats de WhatsApp](../whatsapp-chat-viewer/).

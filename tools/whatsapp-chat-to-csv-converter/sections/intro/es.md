## Exportar un chat de WhatsApp a Excel o Google Sheets

En Android, abre el chat individual o de grupo, toca el menú de tres puntos y elige **Más → Exportar chat**. En iPhone, toca el nombre del contacto o del grupo en la parte superior del chat y elige **Exportar chat**. Si solo quieres guardar los mensajes, elige **Sin archivos** (sin contenido multimedia) y guarda el archivo donde puedas encontrarlo. Consulta los pasos en el [Centro de ayuda de WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Revisa la vista previa y descarga el CSV. En Excel, usa **Datos → Desde texto/CSV**, selecciona UTF-8 y la coma como delimitador. En Google Sheets, importa el CSV como archivo. Importa las columnas de remitente y mensaje como texto para conservar teléfonos y ceros iniciales.

## Qué contiene cada fila

El CSV usa cuatro encabezados fijos. Un mensaje de Alex a las 09:30 del 14 de mayo de 2026 produce estos valores.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Se conserva la hora local del archivo exportado. La opción de elegir el orden del día y el mes solo aparece si no se puede determinar a partir de las fechas del archivo. Por ejemplo, `04/05/2026` puede ser el 4 de mayo o el 5 de abril. En ese caso, elige el formato del teléfono antes de descargar el CSV. Compara las primeras filas con el chat original.

Los saltos de línea de un mensaje permanecen en una celda. Los avisos del sistema sin remitente dejan esa celda vacía. El texto que podría iniciar una fórmula recibe un apóstrofo inicial. Usa el [editor CSV](../csv-editor/) para revisar las filas o [ocultar columnas](../csv-column-redactor/) antes de compartir.

## ¿Qué archivos puedo convertir?

Procesa una conversación exportada a la vez. Un ZIP puede incluir archivos multimedia, pero el convertidor solo lee el texto del chat. Las referencias a adjuntos siguen siendo texto. No puede abrir copias cifradas ni recuperar mensajes eliminados. Los formatos de fecha poco habituales y los encabezados de mensajes pegados pueden afectar la agrupación de líneas.

La conversión se realiza en el navegador. El archivo descargado puede contener mensajes privados y números de teléfono. Para buscar en la conversación o imprimir un fragmento, abre el [visor de chats de WhatsApp](../whatsapp-chat-viewer/).

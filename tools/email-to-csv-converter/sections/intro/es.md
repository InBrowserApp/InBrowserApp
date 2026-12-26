## Cómo convertir correos guardados en una hoja de cálculo

Selecciona o arrastra archivos EML, EMLX de Apple Mail o MSG de Outlook juntos. Cada mensaje legible ocupa una fila, en el orden de selección. Revisa la vista previa y descarga el CSV completo en UTF-8 para Excel o Google Sheets. Los archivos omitidos se enumeran aparte. Al elegir archivos nuevos se sustituye el lote actual.

## ¿Qué contiene cada fila?

Por ejemplo, un correo guardado como **quote.eml** con el asunto **Presupuesto revisado** y dos PDF adjuntos produce una fila con **2** adjuntos. El nombre de archivo ayuda a encontrar el original. La tabla también incluye fecha, remitente, destinatarios, Cc y nombres de adjuntos disponibles. Las imágenes integradas pueden contarse como adjuntos. Una nota señala mensajes posiblemente incompletos.

Las fechas conservan el formato original del mensaje cuando está disponible. Los campos ausentes quedan vacíos. Ordena por remitente o filtra el asunto para encontrar mensajes relacionados. Para revisar el contenido original, abre el archivo en el [visor de correo](/es/tools/email-viewer/).

## ¿Qué queda fuera del CSV?

La exportación omite Cco, el cuerpo de los mensajes y el contenido de los adjuntos. Las direcciones y los asuntos pueden ser sensibles, así que revisa el CSV antes de compartirlo. Las celdas que parecen fórmulas reciben un apóstrofo inicial para reducir el riesgo de ejecución en la hoja de cálculo. Para guardar los archivos, usa el [extractor de adjuntos](/es/tools/email-attachment-extractor/).

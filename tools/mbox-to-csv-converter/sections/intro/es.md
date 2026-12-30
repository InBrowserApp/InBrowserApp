## Exportar un buzón a una hoja de cálculo

Elige un archivo MBOX para crear un índice de tu correo en el que puedas buscar. La vista previa muestra hasta diez mensajes. Descarga el CSV para filtrar todo el buzón por remitente o encontrar todas las respuestas con un asunto concreto. Cada mensaje ocupa una fila en el orden del archivo, incluso cuando varios pertenecen a la misma conversación.

- **Gmail:** Extrae el archivo de Google Takeout y elige un archivo `.mbox` en la carpeta Mail.
- **Thunderbird:** Para una carpeta MBOX, selecciona el archivo llamado, por ejemplo, `Inbox`. El archivo correspondiente `Inbox.msf` es solo un índice.
- **Apple Mail:** Abre la carpeta `.mbox` exportada y elige el archivo llamado `mbox`.

## Qué contiene el CSV

Los cinco nombres de columna son iguales en todos los idiomas. `Date` conserva el texto del encabezado y su zona horaria. `From` y `To` contienen nombres y direcciones. `Subject` contiene el asunto decodificado y `Message-ID` puede ayudar a identificar copias del mismo correo. Los valores que faltan quedan en blanco. Por ejemplo, un mensaje enviado a dos personas tiene ambos destinatarios en una misma celda.

Importa el archivo como UTF-8 con una coma como separador. Elige columnas de texto para conservar las fechas tal como están escritas. Un apóstrofo protege el texto que podría interpretarse como una fórmula de hoja de cálculo. El CSV puede revelar direcciones y asuntos privados.

Compara el recuento con los mensajes individuales de tu aplicación de correo. Un separador dañado puede ocultar un mensaje. Se leen hasta 64 KiB de cabeceras por mensaje.

Se excluyen los cuerpos de los mensajes y los archivos adjuntos. Para leer el correo completo, usa el [visor de MBOX](../mbox-viewer/). Para archivos EML, EMLX o MSG individuales, usa el [conversor de correo a CSV](../email-to-csv-converter/).

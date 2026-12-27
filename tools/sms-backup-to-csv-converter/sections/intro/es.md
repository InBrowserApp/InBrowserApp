## Cómo exportar mensajes de Android a una hoja de cálculo

Elige el **XML de mensajes** creado por SMS Backup & Restore de SyncTech. Si la copia está comprimida, extrae primero el XML. Los registros de llamadas, bases de datos del teléfono y capturas usan otros formatos. Esta herramienta lee archivos XML locales en UTF-8 de hasta 64 MiB y 100.000 mensajes.

Revisa la vista previa y descarga el CSV. Impórtalo como UTF-8 con coma como separador. Configura las columnas de teléfono y marcas de tiempo como **texto** para conservar ceros iniciales, signos más y números largos. También puedes abrirlo en el [editor CSV](/es/tools/csv-editor/).

## ¿Qué contiene cada fila?

El conversor sigue las [definiciones de campos XML de SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Cada SMS o MMS ocupa una fila en el orden del archivo. Se conservan los mensajes repetidos.

- `date_ms` es la marca de tiempo original en milisegundos. Por ejemplo, `1704067200000` se convierte en `2024-01-01T00:00:00.000Z` en `date_utc`.
- `kind` distingue SMS de MMS. `box` usa el código de buzón Android: 1 para recibidos, 2 para enviados y 3 para borradores. `read` usa 1 para leído y 0 para no leído.
- `address` y `contact_name` proceden de la copia. Los nombres pueden faltar. Para MMS de grupo usa las columnas separadas de remitente y destinatarios. Los nombres pueden no coincidir con las direcciones por posición.

## ¿Por qué puede un MMS no tener texto?

El conversor une las partes de texto sin formato con saltos de línea. Un MMS que solo contenga una foto también genera una fila con el cuerpo vacío. Se excluyen los datos multimedia y de presentación. Para copias grandes, crea una copia menor sin multimedia o selecciona menos conversaciones.

El procesamiento permanece en el navegador. Se añade un apóstrofo protector a las celdas que podrían interpretarse como fórmulas de hoja de cálculo. Conserva el XML original para restaurar y protege el CSV descargado como los mensajes originales.

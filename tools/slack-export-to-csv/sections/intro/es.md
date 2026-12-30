## Combina canales de Slack en una hoja de cálculo

Abre un ZIP de exportación de un espacio de trabajo de Slack para combinar archivos JSON diarios como `general/2024-01-01.json`. La carpeta identifica la conversación. Una carpeta de mensajes directos puede mostrar un ID. Solo están disponibles las conversaciones incluidas en la exportación.

También puedes seleccionar juntos archivos JSON diarios. Incluye `users.json` o `org_users.json` del mismo espacio de trabajo para buscar nombres de remitentes. Sin la carpeta, la columna de canal usa el ID del canal del mensaje si existe; de lo contrario queda vacía. Si no hay un perfil coincidente, consulta el ID del remitente.

## Encuentra respuestas en un hilo

Cada fila representa un mensaje. Filtra por canal y compara el `thread_ts` de una respuesta con el `ts` del mensaje principal. Por ejemplo, una respuesta con `thread_ts` de `1704067200.000100` pertenece al mensaje con esa marca en el mismo canal. Importa ambas columnas como texto en Excel para conservar todos los dígitos. La columna de hora legible usa UTC.

El CSV conserva el texto exportado, incluidos códigos de menciones de Slack, y los nombres de archivos cuando existen. Incluye publicaciones de bots y archivos compartidos. Los eventos administrativos, registros de edición y eliminación, subtipos no admitidos y entradas mal formadas se cuentan como omitidos. No se reconstruyen diseños enriquecidos ni reacciones. Las filas siguen el orden de los archivos. Archivos superpuestos pueden repetir mensajes.

## Antes de compartir el CSV

La conversión se realiza localmente. No se abren enlaces ni adjuntos. El CSV UTF-8 añade un apóstrofo antes de posibles fórmulas de hoja de cálculo. Revisa el texto para detectar información privada y usa el [redactor de columnas CSV](../csv-column-redactor/) para quitar identificadores. Para otras estructuras JSON, prueba el [conversor de JSON a CSV](../json-to-csv-converter/).

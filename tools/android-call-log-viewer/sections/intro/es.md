## Cómo consultar una copia del historial de llamadas de Android

En **SMS Backup & Restore** de SyncTech, incluye el registro de llamadas al crear la copia de seguridad. Copia el XML del registro en este dispositivo y ábrelo aquí. Si tienes un ZIP, descomprímelo primero. Elige un archivo XML en UTF-8 de hasta 32 MiB con un máximo de 100000 llamadas. Para el archivo independiente de mensajes, usa el [conversor de copias de SMS a CSV](/es/tools/sms-backup-to-csv-converter/).

## Cómo encontrar llamadas perdidas o consultar el tiempo total de conversación

Las llamadas más recientes aparecen primero. Busca por nombre de contacto o número de teléfono y selecciona un tipo de llamada. Por ejemplo, elige «Perdidas» para ver las llamadas de un número que no atendiste. Las llamadas rechazadas y las bloqueadas se muestran por separado. En copias antiguas, un número oculto puede aparecer en blanco o como un código negativo.

El recuento y la duración total incluyen todos los resultados, incluso las entradas repetidas. La duración se expresa en horas, minutos y segundos. Dos llamadas salientes de 90 y 45 segundos suman `00:02:15`. El total se basa en las duraciones registradas sin aplicar las reglas de facturación de tu operador. Las horas se muestran en UTC, por lo que la fecha puede diferir de la que aparece en el teléfono.

## Cómo exportar el registro de llamadas a una hoja de cálculo

Descarga la lista filtrada como CSV en UTF-8. Cada fila incluye la fecha y hora en UTC, la marca de tiempo Unix original en milisegundos, el número, el nombre del contacto, el tipo de llamada y su código, la duración en segundos y, si consta, el código de presentación del identificador de llamada. Se omiten los identificadores de la SIM y los dígitos introducidos tras la marcación. Consulta las [definiciones de los campos XML de SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) para conocer los campos de origen.

Importa los números de teléfono como texto para conservar los ceros iniciales. Un apóstrofo protege las celdas que podrían interpretarse como fórmulas, incluidos los números que empiezan por el signo más. Todo se procesa en este navegador. Mantén el archivo descargado en privado o [oculta los datos de las columnas sensibles](/es/tools/csv-column-redactor/) antes de compartirlo.

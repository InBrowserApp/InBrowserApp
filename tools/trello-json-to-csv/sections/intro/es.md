## Cómo exportar un tablero de Trello a CSV

Abre el menú del tablero en Trello, elige **Imprimir, exportar y compartir** y exporta JSON. Guarda el archivo y ábrelo aquí. Revisa la vista previa y descarga el CSV. Si tienes un ZIP del espacio de trabajo, extrae primero el JSON de un tablero.

La [guía de exportación de Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) explica que los miembros del tablero pueden exportar JSON. La exportación CSV integrada requiere un espacio de trabajo Premium. Este conversor lee el archivo localmente sin conectarse a tu cuenta.

## Qué contiene cada fila

Cada fila representa una tarjeta en el orden del archivo. Por ejemplo, una tarjeta asignada a Ana y Sam en la lista Revisión permanece en una sola fila. Los nombres comparten una celda separados por punto y coma. Las listas y los miembros se relacionan por ID. Un ID sin coincidencia permanece visible. Las etiquetas sin nombre usan su color cuando está disponible.

El CSV usa encabezados en inglés. Incluye descripciones, ID de tarjetas, enlaces, fechas de inicio y vencimiento, si se completó el vencimiento y última actividad. Las fechas conservan su zona horaria original. Se incluyen las tarjetas archivadas. Filtra `Card archived` y `List archived` por separado para excluir tarjetas archivadas y tarjetas en listas archivadas.

## Antes de compartir la hoja de cálculo

Se omiten las tarjetas sin nombre utilizable. Se excluyen comentarios, adjuntos, campos personalizados y elementos de listas de comprobación. El CSV sirve para informes y no puede restaurar el tablero. El texto que pueda interpretarse como fórmula recibe un apóstrofo inicial.

Revisa descripciones privadas y nombres de miembros en el [editor CSV](../csv-editor/) o [elimina columnas sensibles](../csv-column-redactor/) antes de compartir. Para crear un libro de Excel, [convierte el CSV a XLSX](../csv-to-xlsx-converter/).

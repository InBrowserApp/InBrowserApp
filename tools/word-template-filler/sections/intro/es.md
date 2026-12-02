## Cómo rellenar una plantilla de Word con datos de un CSV

En un documento de Word, escribe un marcador de posición como `{{Name}}` donde deba aparecer un valor. En el CSV, usa `Name` como encabezado de columna e introduce el valor de cada destinatario en una fila distinta. Selecciona la **Plantilla de Word** y los **Datos del CSV**, pulsa **Generar archivos de Word** y, cuando estén listos, **Descargar ZIP**.

Por ejemplo, escribe `¡Enhorabuena, {{Name}}!` en una plantilla de certificado. Con `Name` como encabezado y una fila para `Alex` y otra para `Mina`, obtendrás dos documentos de Word con sus nombres. Los archivos se numeran según el orden de las filas del CSV.

## Preparar la plantilla y los datos

Guarda la plantilla como un DOCX sin cifrar. Puedes colocar los marcadores de posición de texto en párrafos, tablas, encabezados y pies de página. El texto insertado conserva el formato de cada marcador, así que puedes dar estilo a los campos en Word de antemano.

Usa la primera fila del CSV para los nombres de las columnas y asigna un nombre distinto a cada una. Respeta las mayúsculas, minúsculas y espacios de cada marcador, como en `{{First name}}`. Puedes conservar las columnas adicionales en el CSV. Las celdas vacías dejan el campo en blanco. Guarda las hojas de cálculo como CSV en UTF-8 para conservar los caracteres acentuados y los de otros alfabetos. Los valores de texto como `00123` conservan los ceros iniciales.

## Abrir y revisar los archivos de Word generados

Descomprime el ZIP y revisa uno de los DOCX generados antes de enviar los demás. La plantilla, los datos y los archivos generados se quedan en tu navegador. Puedes abrir un resultado con el [Visor de Microsoft Word](../microsoft-word-viewer/) o usar [Comparar documentos de Word](../compare-word-documents/) para comprobar las diferencias de texto entre dos archivos.

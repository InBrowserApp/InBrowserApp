## Abre un mazo de Anki en una hoja de cálculo

Elige un **mazo de Anki (.apkg)** para ver sus notas. Descarga el archivo CSV e impórtalo en Excel, Hojas de cálculo de Google o LibreOffice Calc con codificación UTF-8 y la coma como separador. Al importar, elige el formato de texto para las columnas para conservar los ceros iniciales y evitar la conversión automática a fechas.

De forma predeterminada, el convertidor extrae el texto del HTML. Por ejemplo, `<b>Paris</b>` se convierte en **Paris**. Selecciona **Conservar las etiquetas HTML** para mantener el código guardado. Ninguna de las dos opciones abre enlaces externos ni descarga imágenes.

## ¿Por qué puede haber menos filas que tarjetas?

Anki guarda la información en notas y crea tarjetas a partir de plantillas. Una nota con **París** y **Francia** puede generar dos tarjetas para practicar en ambos sentidos. Al exportarla, ocupa una sola fila.

El CSV usa los encabezados `Field 1`, `Field 2` y así sucesivamente, en el orden en que se guardaron los campos. La última columna es `Tags`. Los primeros campos suelen corresponder al anverso y al reverso, aunque los tipos de nota personalizados pueden tener otros campos. Las filas más cortas se completan con celdas vacías. Las etiquetas se separan con espacios. Los marcadores de respuesta anidada se mantienen en el texto. Se añade un apóstrofo al principio de las celdas que la hoja de cálculo podría interpretar como fórmulas.

## ¿Qué incluye el CSV?

El convertidor lee paquetes de mazos actuales y antiguos. Omite los archivos multimedia, las plantillas de tarjetas, la asignación de tarjetas a mazos y el historial de repasos. Los campos pueden conservar referencias a archivos multimedia, como los nombres de archivos de audio. Guarda el mazo original como copia de seguridad.

El archivo puede ocupar hasta 200 MiB y la base de datos descomprimida, hasta 32 MiB, con un máximo de 50 000 notas. Una nota muy grande o una tabla con muchas columnas también puede superar los límites. Si es necesario, exporta los mazos más pequeños de uno en uno y sin archivos multimedia.

Usa el [editor de CSV](../csv-editor/) para cambiar el nombre de las columnas o [convierte el CSV a Anki](../csv-to-anki-converter/) para crear un mazo nuevo con tarjetas de dos caras.

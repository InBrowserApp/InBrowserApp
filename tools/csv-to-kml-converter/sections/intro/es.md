## Convertir filas de hoja de cálculo en marcas de Google Earth

Abre un CSV o TSV UTF-8, o pega celdas de Excel o Google Sheets. Comprueba el separador, encabezados y campos seleccionados. Cada fila de datos no vacía se convierte en una marca de posición. Solo se exportan las columnas seleccionadas. El procesamiento permanece en el navegador.

Usa grados decimales WGS 84. Sur y oeste son negativos. Sin encabezados, coloca latitud primero y longitud después. Para comas decimales usa tabulaciones o puntos y comas entre columnas. Por ejemplo, una fila `48.8583,2.2945` se convierte en `2.2945,48.8583` en KML porque la longitud va primero en el archivo.

## Nombres, descripciones y rutas

Selecciona una columna de nombre para etiquetar cada punto y otra de descripción para texto sin formato en su globo informativo. La elevación es opcional y usa metros sobre el nivel del mar. Una elevación vacía coloca el punto sobre el suelo.

Elige la opción de ruta para conectar al menos dos puntos en el orden de las filas. La línea sigue el suelo e ignora las elevaciones de los puntos. No sigue carreteras. Corrige el primer error indicado antes de descargar. La vista previa muestra hasta cinco puntos; el archivo descargado incluye todos.

Abre el archivo guardado en Google Earth o el [visor KML](../kml-viewer/). Para la conversión inversa usa [KML a CSV](../kml-to-csv-converter/). Para un dispositivo GPS, prueba [CSV a GPX](../csv-to-gpx-converter/).

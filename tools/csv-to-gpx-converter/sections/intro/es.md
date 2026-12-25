## Cómo convertir coordenadas de una hoja de cálculo a GPX

Abre un archivo CSV o TSV en UTF-8, o copia celdas de Excel o Google Sheets y pégalas aquí. Comprueba el separador, la opción de encabezado y las columnas seleccionadas. Cada registro no vacío se convierte en un punto en el mismo orden. La vista previa muestra hasta cinco puntos. Descarga el archivo GPX 1.1 completo para importarlo en un dispositivo GPS o una aplicación de mapas compatible.

Por ejemplo, usa el encabezado `name,lat,lon,ele` seguido de `Start,48.8583,2.2945,35`. Se crea un punto llamado Start a 48.8583° norte y 2.2945° este, con una elevación de 35 metros.

## ¿Puntos de paso, ruta o trayecto?

- Los **puntos de paso** son lugares independientes, como campings o puntos de referencia topográfica.
- Una **ruta** proporciona a una aplicación de navegación una lista ordenada de paradas. La aplicación decide cómo ir de una a otra.
- Un **trayecto** guarda un segmento de posiciones sucesivas. Úsalo para un recorrido registrado. El conversor no añade carreteras ni puntos intermedios.

## ¿Qué formato de coordenadas funciona?

Usa grados decimales WGS 84. El sur y el oeste son negativos. Si usas comas decimales, separa las columnas con tabulaciones o puntos y comas. La columna opcional de marca de tiempo acepta valores como `2026-05-01T09:30:00Z`, donde Z significa UTC. Incluye un desfase si conoces la zona horaria local. Se omiten las celdas vacías de elevación, nombre y hora.

Comprueba el primer error indicado antes de exportar. El encabezado cuenta como fila 1. Para inspeccionar el archivo guardado, ábrelo en el [visor GPX](/es/tools/gpx-viewer/). Para obtener una tabla de una grabación existente, usa [GPX a CSV](/es/tools/gpx-to-csv-converter/).

## Cómo convertir GPX a CSV

Selecciona o arrastra un archivo `.gpx`. Si contiene varios tipos de puntos, puedes exportarlos todos o elegir los puntos de trayecto, de ruta o de paso. Revisa las primeras filas en la vista previa y descarga toda la selección como un archivo CSV.

## Qué contiene cada fila

Cada fila representa un punto GPX. La latitud y la longitud usan grados decimales en WGS 84. La elevación se expresa en metros y la marca de tiempo conserva el valor del archivo. Las celdas de campos opcionales quedan vacías cuando el punto GPX no tiene un valor para ese campo.

## Cómo se conserva el orden de los trayectos y las rutas

Los números de trayecto y de segmento indican a qué parte del recorrido pertenece cada punto de trayecto. Los números de ruta identifican la ruta de origen. Los números de punto siguen el orden original dentro de cada segmento, ruta o lista de puntos de paso. Los nombres de los grupos y de los puntos se incluyen si aparecen en el archivo.

## Cómo usar el CSV en una hoja de cálculo o un SIG

El archivo descargado usa comas como separador e incluye una fila de encabezados. Ábrelo en Excel, Google Sheets o una herramienta de importación de CSV y usa la latitud y la longitud como columnas de coordenadas. Prueba el ejemplo para ver puntos de trayecto, puntos de ruta y un punto de paso. La conversión se realiza en tu navegador.

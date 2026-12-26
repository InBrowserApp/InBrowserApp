## Exportar muestras de entrenamiento de un FIT

Abre una actividad o recorrido `.fit` de un reloj Garmin, ciclocomputador o aplicación de entrenamiento. Revisa la vista previa y descarga un CSV UTF-8 para Excel u otra hoja de cálculo. El procesamiento permanece en el navegador. Las coordenadas GPS están desactivadas por defecto. Incluso sin ellas, las marcas de tiempo y lecturas de sensores pueden ser personales.

## Cómo leer el CSV

Cada registro FIT se convierte en una fila en el orden original. Los intervalos de registro pueden variar. Usa las marcas de tiempo UTC para representar un entrenamiento a lo largo del tiempo. Las marcas relativas no se convierten en fechas de calendario. Si el archivo contiene varios archivos FIT unidos, el número de archivo identifica cada parte.

Las columnas aparecen solo cuando hay datos. Las celdas vacías indican una medición ausente. Por ejemplo, una sesión de ciclismo en interior puede tener `power_w` y `heart_rate_bpm` sin recorrido GPS. Una lectura de 0 W permanece en cero. La velocidad está en metros por segundo y la distancia y altitud en metros. La velocidad y altitud mejoradas prevalecen sobre los campos estándar.

## Qué omite la exportación

El CSV usa nombres de columna en inglés estables y puntos decimales. Cubre campos de registro comunes y omite resúmenes de vueltas, eventos y campos personalizados de desarrollador. La cadencia está en ciclos por minuto según se registró y puede diferir de los pasos por minuto de una aplicación de carrera. Para examinar la ruta o descargar GPX, abre el [visor FIT](../fit-viewer/). Para un recorrido GPX, usa [GPX a CSV](../gpx-to-csv-converter/).

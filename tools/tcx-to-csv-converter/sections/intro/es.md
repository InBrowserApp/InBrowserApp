## Exportar datos de entrenamiento TCX para Excel

Abre una actividad o recorrido `.tcx` en UTF-8, revisa la vista previa y descarga un CSV en UTF-8. Cada punto de recorrido se convierte en una fila, en el orden del archivo. Usa los números de vuelta y trayecto para agrupar muestras. Las marcas de tiempo conservan sus desplazamientos de zona horaria originales. Los intervalos de registro pueden variar, así que usa la columna de tiempo para los gráficos.

## Interpretar las mediciones

Solo aparecen columnas con datos. Por ejemplo, una sesión de ciclismo en interior puede tener `heart_rate_bpm` y `power_w` sin recorrido. Una celda vacía indica una medición ausente o no válida. Un valor registrado de 0 W permanece en cero. La distancia y la altitud están en metros y la velocidad en metros por segundo.

La velocidad, la potencia y la cadencia de carrera proceden de extensiones Garmin TPX. El CSV separa la cadencia de carrera de la de ciclismo y conserva el recuento original por minuto. Algunos dispositivos cuentan zancadas, por lo que 85 puede corresponder a 170 pasos por minuto.

## ¿Qué permanece privado?

El procesamiento se realiza en tu navegador. Las coordenadas GPS están desactivadas por defecto. El CSV usa encabezados en inglés y puntos decimales y omite nombres, notas y resúmenes de vueltas. Las horas y lecturas de sensores aún pueden identificar un entrenamiento. Para inspeccionar una ruta, abre el [visor de TCX](../tcx-viewer/). Para un archivo FIT, usa [FIT a CSV](../fit-to-csv-converter/).

## Cómo desplazar las horas de un trayecto GPX

Abre un archivo `.gpx` y elige **Aplicar un desfase**. Introduce un valor positivo para desplazar el trayecto a una hora posterior o un valor negativo para moverlo a una hora anterior. Puedes usar segundos, minutos, horas o días. El ajuste sirve para corregir el reloj de un dispositivo o aplicar una diferencia conocida de zona horaria.

## Cómo fijar la primera marca de tiempo del trayecto

Elige **Fijar la primera marca de tiempo** si sabes cuándo empezó realmente la actividad. Introduce la nueva fecha y hora en UTC para el primer punto con marca de tiempo según el orden del archivo. La misma corrección se aplica a todos los puntos de trayecto con hora, así que se conservan los intervalos entre puntos y segmentos.

## Cómo leer las horas originales y corregidas

La vista previa muestra en UTC las marcas de tiempo del primer y del último punto que tienen hora. Si una marca de tiempo del archivo incluye un desfase respecto a UTC, se interpreta con ese desfase. Cuando no indica una zona, se interpreta como UTC. El GPX descargado guarda las marcas corregidas en UTC y conserva la precisión de las fracciones de segundo.

## Cómo descargar el GPX corregido

La descarga conserva las coordenadas, la elevación, la estructura del trayecto y los campos de extensión. La herramienta actualiza las marcas de tiempo de los puntos de trayecto registrados. Prueba el ejemplo para comparar los dos métodos antes de abrir tu archivo. El procesamiento se realiza en tu navegador.

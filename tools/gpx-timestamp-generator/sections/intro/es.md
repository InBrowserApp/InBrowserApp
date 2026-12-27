## Cómo añadir marcas de tiempo a un trayecto GPX

Un trayecto dibujado en un editor de mapas puede tener posiciones sin horas. Para previsualizar un viaje en una aplicación de reproducción, abre el GPX, fija el inicio en UTC e introduce una velocidad media o duración total. Comprueba la llegada estimada y descarga el archivo nuevo. Las marcas son una simulación y no pueden recuperar un viaje registrado.

Por ejemplo, un trayecto de 6 km a 12 km/h tarda 30 minutos. Si empieza a las 09:00 UTC, un punto a 2 km queda a las 09:10 y la llegada a las 09:30. Introducir 30 minutos produce los mismos tiempos.

## ¿Cómo se distribuyen los tiempos?

Cada punto recibe una parte del tiempo transcurrido proporcional a la distancia recorrida hasta él. La distancia sigue el arco de círculo máximo entre puntos consecutivos e ignora la elevación. Los puntos cercanos reciben intervalos menores. Las posiciones duplicadas pueden compartir una marca y los tiempos se redondean a milisegundos.

Los trayectos y segmentos siguen el orden del archivo. Un segmento nuevo empieza cuando termina el anterior, sin añadir distancia entre ambos. La estimación no incluye paradas ni cambios de velocidad.

## ¿Qué cambia en el archivo?

La descarga añade o reemplaza la hora de cada punto de trayecto (`trkpt`). Conserva elevaciones, extensiones, rutas y puntos de paso. El original permanece en tu dispositivo. La copia sigue conteniendo datos de ubicación. Para eliminar secciones privadas, usa el [recortador de trayectos GPX](../gpx-track-trimmer/).

Si el trayecto ya tiene intervalos correctos pero el reloj estaba mal, usa el [desplazador de tiempo GPX](../gpx-time-shifter/) para conservarlos.

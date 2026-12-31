## Cómo obtener tu historial de actividades de Strava

En la web de Strava, ve a **Ajustes → Mi cuenta**. En la opción de descarga de la cuenta, selecciona **Comenzar** y solicita tu archivo. Sigue el enlace del correo electrónico, descomprime la descarga y elige `activities.csv` en la carpeta principal. Un archivo GPX individual o una hoja de cálculo con los nombres de las columnas cambiados no sirven.

El archivo se procesa en este navegador. Aquí no necesitas iniciar sesión ni conectar tu cuenta. El resumen omite los nombres, las descripciones y las rutas de las actividades. Revisa las cifras y las etiquetas de actividad antes de compartir una copia.

## Compara años y deportes

Selecciona un año para ver el desglose por deporte o elige un deporte para comparar años. Combina ambos filtros para centrarte en una temporada de carrera o ciclismo. El año se toma de la fecha exportada, sin ajustes de zona horaria. Cada fila cuenta una vez, aunque dos filas describan el mismo entrenamiento.

Por ejemplo, una carrera de 5 km y una salida en bici de 20 km suman 25 km, unas 15,53 millas. Si seleccionas solo la carrera, obtienes 5 km. Para consultar una ruta concreta, abre el archivo correspondiente en el [visor de archivos FIT](../fit-viewer/).

## ¿Qué mediciones se incluyen?

La exportación estándar contiene dos columnas de distancia. La herramienta usa la segunda, en metros, para evitar la distancia redondeada que se muestra en pantalla. El tiempo en movimiento se calcula a partir de los segundos en movimiento, excluye las paradas registradas por Strava y se muestra en formato `hh:mm:ss`. El desnivel positivo suma los metros de ascenso sin restar los descensos. Los totales se convierten antes de redondearlos.

Se omiten las filas sin ID numérico de actividad, año de cuatro cifras o tipo de actividad. Si falta una medición o no es válida, solo se excluye del total correspondiente. Un entrenamiento estático puede contar como actividad sin sumar distancia. Para relacionar tiempo y distancia en una sola carrera, usa la [calculadora de ritmo de carrera](../running-pace-calculator/).

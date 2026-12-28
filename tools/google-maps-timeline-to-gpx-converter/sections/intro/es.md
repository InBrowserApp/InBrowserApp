## Cómo convertir Cronología de Google Maps a GPX

Usa la exportación de Cronología del teléfono. En Android, busca Cronología en Ubicación dentro de Ajustes.

**iPhone** · Google Maps → Ajustes → Ubicación y privacidad / Contenido personal

Los nombres de los menús varían según la versión. Abre aquí el archivo `Timeline.json` o `location-history.json`. El conversor lo lee localmente sin solicitar un mapa.

Deja las fechas vacías para todo el archivo, o elige una fecha inicial o final y aplica el intervalo. Ambas fechas son inclusivas y usan UTC. Comprueba el intervalo y descarga el recorrido GPX 1.1. Puedes revisarlo en el [visor GPX](/es/tools/gpx-viewer/) o [convertirlo a CSV](/es/tools/gpx-to-csv-converter/) para una hoja de cálculo.

## ¿Qué posiciones y horas se incluyen?

El conversor lee muestras `timelinePath` de `semanticSegments` o de una lista de entradas de nivel superior. Algunas exportaciones guardan un punto como `35.68°, 139.76°` con su propia hora. Otras usan `geo:35.68,139.76` y un desplazamiento en minutos desde el inicio del segmento.

Por ejemplo, un segmento que empieza en `2024-03-01T00:55:00+01:00` comienza a las 23:55 UTC del 29 de febrero. Un punto diez minutos después cae el 1 de marzo a las 00:05 UTC. Un filtro para el 1 de marzo solo incluye el punto posterior.

## ¿Por qué hay huecos en mi recorrido?

Cada ruta permanece separada. Un punto no válido o filtrado también inicia una discontinuidad. Se excluyen visitas, resúmenes de actividad y los antiguos datos `Records.json` de Takeout. El conversor no adivina posiciones ausentes ni reconstruye carreteras entre muestras.

El archivo descargado puede revelar tu casa o lugar de trabajo. Usa el [recortador de recorridos GPX](/es/tools/gpx-track-trimmer/) para eliminar extremos sensibles antes de compartir.

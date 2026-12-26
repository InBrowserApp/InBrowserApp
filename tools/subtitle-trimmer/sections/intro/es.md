## Cómo recortar subtítulos para un fragmento de vídeo

Al recortar un fragmento corto de una grabación más larga, el archivo de subtítulos original sigue usando la línea de tiempo de toda la grabación. Elige el archivo SRT o WebVTT e introduce los mismos tiempos de inicio y fin que usaste en el editor de vídeo. Para el final, usa la posición en la línea de tiempo original, no la duración del fragmento. Deja el final vacío para conservar todo lo que sigue al inicio.

Comprueba las nuevas marcas de tiempo y descarga el archivo. Para reproductores que buscan subtítulos por nombre, coloca el vídeo y los subtítulos en la misma carpeta con nombres coincidentes, como `demo.mp4` y `demo.srt`.

## ¿Qué ocurre en los puntos de corte?

En un fragmento de **01:30 a 02:00**, un subtítulo de 01:32–01:35 aparece en 00:02–00:05. Se conservan los dos segundos sin subtítulos del principio. También se aceptan tiempos en segundos y hasta tres decimales: 90.5 y 01:30.500 indican el mismo instante.

Un subtítulo de 01:29 a 01:31 se conserva de 00:00 a 00:01. Se excluyen los subtítulos que terminan exactamente en 01:30 o empiezan exactamente en 02:00. Se conserva el texto completo de los subtítulos que atraviesan un corte. Comprueba esas palabras con el audio.

## Formatos de archivo y tiempos

La descarga usa UTF-8 y el formato de subtítulos original. Las entradas SRT se renumeran desde 1. Los archivos WebVTT independientes conservan los identificadores y la posición de las entradas. Los segmentos de streaming con X-TIMESTAMP-MAP necesitan primero una línea de tiempo independiente.

Usa [Recortar vídeo](/es/tools/video-trimmer/) para cortar el vídeo. Si los subtítulos se desincronizan gradualmente durante la reproducción, usa [Sincronizar subtítulos](/es/tools/subtitle-drift-fixer/) para corregir el desfase.

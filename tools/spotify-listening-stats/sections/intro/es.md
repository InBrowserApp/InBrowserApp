## Cómo obtener tu historial de escucha de Spotify

En tu cuenta de Spotify, abre la configuración de privacidad y solicita la descarga de tus datos. Los datos de la cuenta incluyen el historial de streaming reciente. Elige el historial de streaming ampliado para años anteriores. Cuando la descarga esté lista, abre aquí el ZIP o selecciona juntos los archivos JSON de música. Entre los nombres habituales están `StreamingHistory_music_0.json` y `Streaming_History_Audio_2023-2024_0.json`.

Usa una exportación cada vez. Las descargas con periodos superpuestos pueden contar dos veces la misma reproducción. Los archivos pueden contener direcciones IP e información del dispositivo. Esta herramienta los lee en tu navegador sin conectarse a tu cuenta.

## Explora tus escuchas año por año

Elige un año para ver los totales mensuales y hasta diez artistas y diez canciones ordenados por tiempo de escucha. Selecciona todos los años para comparar los totales anuales. Copia un resumen del periodo seleccionado para guardarlo fuera del navegador.

El tiempo procede de `msPlayed` o `ms_played`. Escuchar una canción durante 90 segundos y después durante 30 aporta dos reproducciones y dos minutos. Las canciones se agrupan por artista y título, de modo que las grabaciones con los mismos datos comparten una entrada.

## Por qué los totales pueden diferir de Spotify Wrapped

Cuenta cada reproducción con tiempo positivo, incluso una canción que saltaste después de unos segundos. Toda la duración se asigna al mes en que terminó la reproducción en UTC. Una canción que termina poco después de medianoche del 1 de enero en UTC cuenta para el nuevo año. Wrapped puede usar otro periodo y otras reglas de recuento.

El informe excluye episodios de pódcast, audiolibros y registros sin fecha válida, duración positiva, artista o título. Para obtener una hoja de cálculo fila por fila, abre un archivo de historial en el [conversor de JSON a CSV](../json-to-csv-converter/). Para revisar una lista guardada, usa el [conversor de M3U a CSV](../m3u-to-csv-converter/).

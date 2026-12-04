## Cómo reproducir archivos de audio locales en el navegador

Selecciona o arrastra uno o varios archivos de audio. Pulsa el botón de reproducción para escuchar el primero o elige cualquier archivo de la cola de reproducción. Usa la barra de progreso para saltar al punto que quieras. Al terminar una pista, el reproductor pasa a la siguiente.

Pulsa **Añadir archivos** para ampliar la cola mientras escuchas. Puedes quitar un archivo de la cola o pulsar **Vaciar cola** para empezar de nuevo.

La cola de reproducción muestra los títulos y artistas guardados en archivos como MP3, FLAC y M4A. El reproductor puede mostrar la carátula incluida en la pista actual. Si no puede leer el título de una pista, muestra el nombre del archivo.

## ¿Qué formatos de audio puedo reproducir?

Entre los formatos habituales están MP3, WAV, FLAC, AAC, M4A, Ogg Vorbis y Opus. El reproductor también puede abrir AIFF, WMA, Monkey’s Audio (APE) y WavPack (WV). Puedes usarlo para revisar una grabación de voz, escuchar un álbum sin pérdida o abrir un archivo de audio antiguo.

La extensión indica el contenedor o el tipo de archivo. El audio que contiene puede estar codificado de distintas formas. Por ejemplo, un archivo M4A puede contener audio AAC o Apple Lossless (ALAC). Si un archivo no se reproduce, ábrelo en el Visor de información multimedia para identificar el códec.

## ¿Por qué algunos archivos tardan más en empezar?

Si el navegador puede reproducir el archivo directamente, lo abre en el reproductor. Para los demás formatos compatibles, la herramienta carga un decodificador WebAssembly y prepara una copia temporal en MP3 de la pista seleccionada. Las grabaciones largas pueden tardar más en prepararse. Mientras tanto, puedes elegir otra pista.

## ¿Se suben mis archivos a internet?

El navegador lee y reproduce los archivos en tu dispositivo. El decodificador se descarga cuando hace falta y el audio se procesa de forma local. La cola de reproducción se conserva durante la sesión actual de la página.

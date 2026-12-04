## Cómo reproducir una imagen de CD BIN/CUE

1. Selecciona o arrastra el archivo `.cue` y los archivos `.bin` correspondientes. Si el disco está dividido en varios BIN, selecciónalos juntos. Puedes añadir los que falten cuando el reproductor te lo indique.
2. Elige una pista de la lista para reproducirla o pulsa el botón de reproducción para empezar por la primera. Usa la barra de progreso para saltar al punto que quieras.
3. Pulsa **Abrir otro disco** para cambiar de imagen.

## Qué son los archivos BIN y CUE

El archivo CUE indica en qué archivo está cada pista y dónde empieza. Los archivos BIN contienen los sectores del disco. Por ejemplo, si el CUE indica `Album (Track 02).bin`, selecciona ese archivo junto con el CUE. Si el CUE incluye títulos e intérpretes, aparecen en la lista de pistas. Si no, el reproductor muestra el número original de cada pista.

## Qué imágenes de disco son compatibles

Puedes reproducir imágenes de CD de audio guardadas en un solo BIN o repartidas en varios. En los CD de modo mixto, como los de juegos clásicos de PC con banda sonora en CD de audio, el reproductor muestra las pistas de audio y omite las de datos. Si el CUE hace referencia a archivos de música comprimidos, el reproductor no puede abrirlos. La hoja CUE debe indicar que los archivos de audio son de tipo `BINARY` (PCM de orden de bytes little endian).

Una imagen ISO estándar suele contener una pista de datos. Usa el Visor de imágenes ISO e ISZ para explorar sus archivos. Para ver los archivos de la pista de datos de un disco BIN/CUE, usa el Visor de imágenes BIN y CUE. Ambos están en la sección Herramientas relacionadas.

## ¿Se sube mi música a internet?

La reproducción tiene lugar en tu dispositivo. El reproductor lee el CUE y usa solo los datos de audio de la pista seleccionada. Así puedes abrir un BIN grande sin tener que cargar todo el disco en memoria.

## Cómo dividir un álbum FLAC o WAV con un archivo CUE

1. Elige o arrastra el álbum completo y su archivo `.cue`. Puedes añadirlos juntos o de uno en uno.
2. Comprueba los títulos, los tiempos de inicio y la duración en la lista de pistas. Si los tiempos no cuadran, sustituye el archivo CUE por el que venía con el álbum.
3. Selecciona **Dividir en pistas**. Descarga las pistas que quieras por separado o selecciona **Descargar todo en ZIP** para guardar el álbum completo.

Si el álbum está en FLAC, las pistas se guardan en FLAC. Si está en WAV PCM, se guardan en WAV. La herramienta admite audio de 16 y 24 bits y conserva las muestras, la frecuencia de muestreo y los canales. El nombre de cada archivo incluye el número y el título de la pista. Las etiquetas guardan el título, el artista, el álbum y el número de pista que figuren en el CUE. Los archivos se procesan en tu dispositivo.

## Cómo marca el archivo CUE los límites de cada pista

Un archivo CUE es un archivo de texto que enumera las pistas de una grabación. Cada `INDEX 01` indica el inicio de una pista en minutos, segundos y fotogramas de CD. Por ejemplo, `03:12:37` significa 3 minutos, 12 segundos y 37/75 de segundo. La herramienta usa esos tiempos para cortar en la muestra de audio correspondiente.

El audio del intervalo previo comprendido entre `INDEX 00` y el siguiente `INDEX 01` queda al final de la pista anterior. Si hay audio antes del inicio de la primera pista, se incluye en la pista 1 para conservar toda la grabación. Si el archivo CUE hace referencia a varios archivos, utiliza uno que corresponda únicamente al archivo del álbum que quieres dividir.

## ¿Por qué aparecen caracteres extraños en algunos títulos?

Algunos archivos CUE antiguos usan una codificación de texto regional. Si aparece el selector **Codificación del archivo CUE**, elige la opción que muestre los títulos correctamente antes de dividir el álbum. También puedes guardar el archivo CUE en UTF-8 con un editor de texto y volver a abrirlo.

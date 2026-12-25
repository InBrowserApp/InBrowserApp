## ¿Cuánto espacio ocupa una hora de audio?

Una hora de PCM estéreo a 48 kHz y 24 bits ocupa **1036,8 MB** de datos de audio. Con una tasa de bits total de 128 kbps, una hora de MP3 ocupa unos **57,6 MB**. Para planificar una sesión, selecciona **Tiempo de grabación** e introduce el espacio libre de la grabadora o tarjeta de memoria.

## Cómo calcular el tamaño de un archivo WAV

Para PCM sin comprimir, multiplica las muestras por segundo por los bits almacenados por muestra y por el número de canales. Multiplica por la duración en segundos y divide entre ocho para convertir bits en bytes.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bytes

Cuenta todos los canales que grabes. Cuatro micrófonos mono y una mezcla estéreo independiente suman seis canales. Si la grabadora almacena 24 bits válidos en un contenedor de 32 bits, elige 32. Si ya tienes un archivo de muestra, comprueba la codificación con el [visor de información multimedia](/es/tools/media-info-viewer/).

## ¿Cuánto tiempo puedo grabar?

Divide los bytes disponibles entre los bytes por segundo. Un GB decimal equivale a 1000 MB, mientras que un GiB equivale a 1024 MiB. Un MiB contiene 1048576 bytes. A 128 kbps, 1 GB permite grabar unas **17 horas y 21 minutos**, sin contar datos adicionales. Comprueba los límites de tamaño de archivo y de sesión de la grabadora y deja espacio para metadatos.

Para MP3, AAC u Opus, usa la tasa de bits total de todos los canales. Con tasa variable, la media depende del audio. FLAC también varía según el contenido. Usa la media de una grabación similar para estimar su tamaño.

## ¿Qué bitrate de video cumple un límite de tamaño?

Elige **Bitrate de video**, introduce la duración y el tamaño objetivo y establece el bitrate combinado de todas las pistas de audio. Copia el resultado en kbps al ajuste de bitrate medio del codificador. Para video sin sonido, introduce 0 en audio.

Un video de 10 minutos dura 600 segundos. Un objetivo de 150 MB permite 2000 kbps en total. Con 128 kbps de audio quedan **1872 kbps** para video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

La calculadora redondea el bitrate disponible hacia abajo a kbps enteros. Un byte contiene ocho bits. Las unidades son decimales: 1 MB equivale a 8000 kilobits, 1 GB a 1000 MB y 1 Mbps a 1000 kbps.

## Estimar el tamaño antes de grabar

Elige **Tamaño del archivo** e introduce los bitrates medios de video y audio. Para una hora con 8 Mbps de video y 128 kbps de audio, el tamaño estimado es **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657.6 MB`

Usa valores medios para video de bitrate variable. El bitrate máximo o la resolución por sí solos no predicen el tamaño final. Los metadatos del contenedor, los subtítulos y las variaciones del codificador pueden superar el límite. Deja margen y comprueba el archivo final.

Para examinar una grabación existente, usa [Visor de información multimedia](/es/tools/media-info-viewer/). Para reducir un archivo terminado, usa [Comprimir video](/es/tools/video-compressor/).

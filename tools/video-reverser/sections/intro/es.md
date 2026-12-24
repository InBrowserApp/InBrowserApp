## Cómo reproducir un vídeo hacia atrás

Elige o arrastra un archivo corto MP4, MOV, WebM o MKV. La primera vista previa reproduce el clip original. Deja desactivada la opción de audio para un vídeo sin sonido o selecciona **Invertir también el audio** para reproducir la pista principal hacia atrás. Elige **Invertir vídeo**, comprueba el resultado y descarga el MP4.

Invertir cambia el orden de los fotogramas. No refleja la imagen. Por ejemplo, una pelota que cae al agua parece saltar fuera de ella. Para un bucle hacia delante y atrás, usa [unir vídeos](/es/tools/video-merger/) para juntar el original y el clip invertido.

## ¿Por qué hay un límite de 15 segundos?

El navegador guarda los fotogramas decodificados en memoria para leerlos en orden inverso. Elige un archivo de hasta 100 MiB y 15 segundos. Para una grabación más larga, aísla primero la acción con el [recortador de vídeo](/es/tools/video-trimmer/). Si tu dispositivo se queda sin memoria, prueba un clip más corto.

## Calidad y sonido de salida

La herramienta vuelve a codificar el vídeo en H.264 a 24 fotogramas por segundo y reduce el lado más largo a 960 píxeles si es necesario. La duración puede variar ligeramente según el tiempo de los fotogramas. Con audio activado, la pista principal se invierte y guarda como AAC. Los clips sin audio permanecen en silencio. Se omiten pistas adicionales y subtítulos.

El procesamiento ocurre en tu dispositivo. El navegador carga el motor de procesamiento la primera vez. Las extensiones por sí solas no garantizan compatibilidad con el códec. Si el navegador no puede previsualizar el original, aún puedes intentar exportarlo.

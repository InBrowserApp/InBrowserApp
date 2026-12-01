## Comprobar la reproducción y la grabación en este navegador

Abre **Vídeo** o **Audio** para comparar formatos multimedia habituales. Cada fila muestra el tipo MIME exacto que se comprueba. **Reproducción** consulta si el reproductor multimedia HTML del navegador puede reproducir esa combinación. **Grabación** consulta si MediaRecorder admite esa misma combinación como formato de salida. La prueba consulta el navegador de este dispositivo sin cargar un vídeo, abrir un archivo ni pedir acceso a la cámara o al micrófono.

Por ejemplo, un navegador puede reproducir audio MP3 y grabar en WebM con Opus. Si estás eligiendo un formato para una función de grabación web, compara la columna **Grabación** en los navegadores que necesites admitir. Si un archivo no se abre, empieza por **Reproducción**.

## Comprobar un contenedor y un códec concretos

Un contenedor como MP4 o WebM puede contener distintas pistas de audio y vídeo. El parámetro opcional `codecs` identifica esas pistas con más precisión que la extensión del archivo. Para comprobar un WebM con vídeo VP9 y audio Opus, introduce `video/webm; codecs="vp9,opus"` en **Comprobar un tipo MIME** y selecciona **Comprobar**. Para identificar las pistas de un archivo existente, usa el [Visor de información multimedia](../media-info-viewer/).

## Interpretar los resultados

- **Probable** significa que el navegador espera poder reproducir el tipo indicado. **Incierto** significa que necesita más información, a menudo sobre las pistas o el perfil del códec.
- **Compatible** en la columna **Grabación** significa que MediaRecorder indica que puede producir ese formato. **No disponible** significa que el navegador no ofrece la comprobación de grabación.
- **Incompatible** significa que el navegador indica que no admite el tipo MIME solicitado en esa columna. Si introduces un tipo personalizado, revisa cómo está escrito y la lista de códecs.

El informe del navegador se refiere al tipo mostrado. La comprobación de grabación puede reconocer un códec sin verificar todos los detalles de su perfil o nivel. El perfil exacto del códec, la resolución, la profundidad de bits, el sistema operativo y el hardware disponible pueden afectar a un archivo o una grabación reales. Si falla un archivo de un tipo compatible, examina sus pistas e intenta reproducirlo en el navegador y dispositivo de destino.

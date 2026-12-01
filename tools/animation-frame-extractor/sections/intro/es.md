## Extrae fotogramas de GIF, APNG o WebP animado

Abre una animación y usa el número de fotograma o los botones de flecha para ver las imágenes una por una. La vista previa muestra cada fotograma completo tal como se ve durante la reproducción, incluidas las partes que se mantienen de fotogramas anteriores. Descarga el fotograma seleccionado en PNG con las dimensiones y la transparencia de la imagen original.

## Guarda todos los fotogramas y su duración

Selecciona **Descargar todos los fotogramas en ZIP** para guardar una secuencia de archivos PNG numerados. El ZIP incluye `timing.csv`, con el nombre de cada PNG y la duración del fotograma registrada en la animación, en milisegundos. Algunos visores muestran los fotogramas muy breves durante más tiempo del indicado. Por ejemplo, 100 ms equivalen a una décima de segundo. Usa esos datos si necesitas recrear una animación con fotogramas de distintas duraciones.

## ¿Cómo se extraen los fotogramas de la animación?

Algunos formatos guardan solo la parte de la imagen que cambia entre fotogramas. La herramienta aplica esos cambios para reconstruir cada fotograma completo. Un APNG también puede incluir una imagen fija para visores antiguos. El ZIP contiene los fotogramas de la animación en orden de reproducción. Tus archivos se procesan localmente en tu navegador.

## Cómo comprimir un archivo a .gz

Elige un archivo o arrástralo al recuadro de líneas discontinuas. La compresión comienza automáticamente. Compara los tamaños y descarga el resultado. Por ejemplo, `access.log` se convierte en `access.log.gz`. El archivo original permanece intacto.

Gzip no tiene pérdida. Al descomprimir el archivo se recupera cada byte, incluidos los finales de línea y la codificación original del texto. El nombre de la descarga conserva la extensión original, pero esta herramienta no incluye el nombre del archivo de origen en la cabecera gzip. Para abrir un archivo `.gz`, usa el [visor de archivos comprimidos](/es/tools/archive-viewer/) o ejecuta `gunzip access.log.gz` en una terminal.

## ¿Cuándo ahorra espacio gzip?

Los registros, las exportaciones CSV, JSON y los recursos web suelen contener texto repetido. Gzip usa DEFLATE para codificar de forma eficiente las secuencias repetidas. Si un CSV de 10 MB se comprime a 2 MB, ahorras 8 MB, es decir, un 80 %. Un archivo diminuto puede aumentar de tamaño porque gzip añade una cabecera y un pie. Las imágenes JPEG, los vídeos y los archivos ZIP ya están comprimidos y suelen reducirse muy poco.

Los archivos se procesan localmente. El navegador necesita espacio para el resultado comprimido, por lo que los archivos muy grandes pueden superar los recursos disponibles del dispositivo.

## ¿Gzip, ZIP o TAR.GZ?

Usa gzip cuando un servicio solicite un único archivo `.gz`. Para compartir varios archivos con sus nombres y carpetas, usa el [creador de ZIP](/es/tools/zip-creator/). Para obtener un archivo `.tar.gz`, reúne primero los archivos en un archivo TAR y después comprime ese archivo `.tar` aquí. Cambiar la extensión de un archivo ZIP a `.gz` no lo convierte.

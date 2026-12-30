## Cómo exportar tus publicaciones de X a CSV

Solicita una copia de tus datos en la configuración de tu cuenta de X (antes Twitter). Cuando la descarga esté lista, extrae el ZIP en tu dispositivo y abre la carpeta `data`. Elige `tweets.js` o el antiguo `tweet.js`. Si también ves archivos como `tweets-part1.js`, selecciónalos juntos.

Previsualiza hasta diez publicaciones y descarga el CSV completo. Solo se leen los archivos de publicaciones seleccionados. El conversor no necesita tu contraseña, mensajes directos ni carpeta multimedia. Lee el JSON dentro de la asignación del archivo sin ejecutar JavaScript.

## ¿Qué contiene cada fila?

Cada publicación legible ocupa una fila. Las primeras columnas muestran la hora UTC, el texto archivado, los Me gusta y las republicaciones. Por ejemplo, dos archivos con 80 y 20 publicaciones válidas producen **100 filas** más el encabezado. Las filas siguen el orden de selección de archivos y luego el orden del archivo. Las publicaciones repetidas se conservan.

El CSV también incluye ID y enlace de la publicación, idioma, datos de respuesta, hashtags y enlaces web ampliados cuando están disponibles. Los recuentos reflejan la fecha de exportación. Los enlaces cortos permanecen como se archivaron. Se excluyen archivos multimedia y archivos separados de publicaciones largas. Las entradas sin ID o campo de texto utilizable se cuentan como omitidas.

## Cómo conservar ID largos en Excel

Importa el archivo UTF-8 como datos separados por comas. Define las columnas de ID de publicación y respuesta como **Texto** antes de cargar. Abrir el archivo directamente puede redondear números largos. Los campos que podrían iniciar una fórmula pueden llevar un apóstrofo protector.

Usa el [editor CSV](../csv-editor/) para filtrar filas o el [redactor de columnas CSV](../csv-column-redactor/) para quitar columnas sensibles antes de compartir. Comprueba también si el texto contiene datos personales.

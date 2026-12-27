## Convertir una lista de reproducción en hoja de cálculo

Abre un archivo M3U o M3U8 en UTF-8 para revisar las diez primeras entradas. Descarga el CSV para ordenar pistas por duración, revisar rutas duplicadas o comparar grupos de canales en Excel o LibreOffice. Cada línea no vacía que no empieza por `#` aporta una ubicación. Se conservan el orden y las entradas repetidas.

Por ejemplo, si `#EXTINF:183,Evening walk` va seguido de `Music/walk.flac`, la fila contiene el título Evening walk, esa ruta relativa y 183 segundos de duración. Una ruta sin metadatos deja vacíos título y duración. Usa el [convertidor de rutas M3U](/es/tools/m3u-path-converter/) para actualizar carpetas después de mover archivos.

## ¿Qué campos IPTV se incluyen?

El CSV tiene siete columnas. A `title`, `location`, `group` y `duration_seconds` les siguen `tvg-id`, `tvg-name` y `tvg-logo`. Los títulos pueden contener comas. Una duración negativa como `-1` indica longitud desconocida y deja la duración vacía. Las URL de logotipos se exportan como texto.

El conversor lee `group-title` en una entrada y admite `#EXTGRP` para una serie de canales. Una directiva de grupo vacía o un título explícito termina la agrupación anterior. Se omiten opciones del reproductor y otros comentarios. Un manifiesto HLS con directivas `#EXT-X-` describe una transmisión y no se convierte aquí. Un canal de una lista normal puede apuntar a una URL HLS.

## Abrir el CSV en Excel

Importa el CSV como UTF-8 con coma como delimitador. Configura las columnas de ID y ubicación como texto para conservar ceros iniciales y evitar conversiones automáticas. Las celdas parecidas a fórmulas se protegen con un apóstrofo. Revisa rutas privadas y tokens de acceso antes de compartir. Los archivos permanecen en el navegador y no se contactan las direcciones multimedia.

Usa el [editor CSV](/es/tools/csv-editor/) para eliminar columnas sensibles o el [convertidor CSV a XLSX](/es/tools/csv-to-xlsx-converter/) para crear un libro.

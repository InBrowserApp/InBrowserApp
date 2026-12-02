## Cómo corregir subtítulos que se desincronizan

1. Elige un archivo SRT o WebVTT independiente. La herramienta rellena dos tiempos de subtítulos a partir del principio y del final del archivo. Cámbialos si quieres usar dos líneas que reconozcas.
2. Para cada punto de sincronización, busca la misma línea en el video e indica cuándo debe empezar en **Tiempo correcto en el video**. Elige dos momentos bien separados de la misma versión del video.
3. Compara los tiempos en la vista previa y descarga los subtítulos corregidos en su formato original. Tu archivo permanece en tu dispositivo.

## Ejemplo de corrección de un desfase gradual

Supón que el subtítulo de 00:00:10.000 debe aparecer en 00:00:11.000 en el video y que el de 00:01:50.000 debe aparecer en 00:01:53.000. Introduce esos dos pares. Un subtítulo situado en 00:01:00.000 pasará a 00:01:02.000. La misma regla de ajuste se aplica al inicio y al fin de cada entrada. Si todas las líneas están desplazadas por la misma cantidad, usa esa misma diferencia en los dos puntos de sincronización.

## Qué conserva el archivo corregido

El archivo de salida conserva el texto original. En WebVTT se mantienen los ajustes de cada entrada, los estilos y las regiones. Las marcas de tiempo dentro del texto se ajustan junto con la entrada correspondiente. Las partes que quedarían antes de 00:00 se recortan. Dos puntos de sincronización corrigen un desfase que cambia de forma regular en la misma versión del video. Si primero necesitas abrir los subtítulos en otro formato o con otra codificación, usa **Conversor de subtítulos**. La herramienta lee UTF-8 y UTF-16 con marca de orden de bytes (BOM) y escribe en UTF-8.

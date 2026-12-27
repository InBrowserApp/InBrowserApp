## Convertir etiquetas de Audacity en marcas de tiempo para capítulos

Exporta una pista de etiquetas como archivo TXT estándar en Audacity. Ábrelo aquí o pega las filas. El conversor detecta el formato a partir de la primera línea no vacía y conserva el orden original. Todo se ejecuta en el navegador.

En un [archivo estándar de etiquetas de Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), las tabulaciones separan los segundos de inicio, los de fin y el texto opcional. Una etiqueta puntual tiene tiempos iguales. Un intervalo termina más tarde. El siguiente intervalo comienza en 65.25 segundos.

```text
65.250000	80.500000	Consejos de grabación
```

El resultado es `01:05.25–01:20.5 Consejos de grabación`. Para obtener `01:05 Consejos de grabación` en una descripción, elige inicios en segundos enteros. Se elimina el final y se redondea hacia abajo. Conserva el archivo original si necesitas precisión.

## Importar marcas de tiempo a Audacity

Pega una entrada por línea, como `00:00 Bienvenida` o `1:02:03 Preguntas`. Para un intervalo, une los dos tiempos con un guion o raya corta sin espacios. Usa hasta seis decimales. Descarga el archivo TXT e impórtalo como etiquetas en Audacity. Los inicios de capítulos se convierten en etiquetas puntuales.

Mantén tabulaciones reales entre columnas. Usa exportaciones estándar sin filas de frecuencias. Los archivos de audio, los proyectos y los bloques de subtítulos SRT no forman parte de este formato.

## Antes de publicar capítulos

Para los [capítulos de YouTube](https://support.google.com/youtube/answer/9884579), empieza en `00:00`, indica al menos tres marcas de tiempo en orden ascendente y deja al menos diez segundos por capítulo, incluido el último. Comprueba la duración final con el vídeo. Para notas de podcasts y JSON, envía los inicios al [generador de capítulos de podcast](/es/tools/podcast-chapter-generator/).

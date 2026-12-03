## Cómo comprimir un archivo APNG

Elige un PNG animado con extensión `.png` o `.apng`. La herramienta muestra una vista previa sobre un fondo de cuadros y comprueba el archivo al abrirlo. Selecciona **Comprimir APNG** para optimizarlo y compara el tamaño original con el comprimido. Usa **Descargar PNG** para guardar el resultado con la extensión que pide LINE. El archivo se procesa en tu navegador.

Un APNG (PNG animado) contiene varios fotogramas y conserva tanto los fondos transparentes como los bordes suaves con semitransparencia. La compresión sin pérdidas reorganiza los datos de imagen y mantiene los píxeles, las dimensiones, la duración de los fotogramas y el número de reproducciones. Si el archivo ya está bien optimizado, puedes guardar una copia en PNG del original.

## Requisitos de APNG para los stickers animados de LINE

- **Formato y tamaño.** Envía un `.png` animado de hasta 1 MB en RGB o RGBA. El lienzo del sticker puede medir hasta **320 × 270 px** y al menos uno de sus lados debe medir **270 px** o más. Un archivo de 320 × 240 px cumple esta regla, mientras que uno de 256 × 256 px queda por debajo del mínimo.
- **Fotogramas y duración.** Usa **entre 5 y 20 fotogramas** y **entre 1 y 4 reproducciones**. Cada reproducción debe durar exactamente 1, 2, 3 o 4 segundos. La animación debe terminar en un máximo de 4 segundos contando todas las reproducciones. Por ejemplo, 10 fotogramas de 100 ms cada uno suman un segundo por reproducción y cuatro segundos con cuatro reproducciones. Incluye al menos dos fotogramas visualmente distintos.
- **Fondo transparente.** El verificador busca píxeles totalmente transparentes en cada fotograma que se muestra. Usa la vista previa para comprobar que el área que rodea la ilustración sea transparente. LINE muestra el primer fotograma como imagen estática en su tienda de stickers, así que elige uno que se entienda por sí solo.

Estas comprobaciones se aplican a un sticker individual. Consulta la [guía de LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) y las [reglas detalladas de reproducción](https://creator.line.me/en/guideline/animationsticker/detail/) para preparar la imagen principal, el icono de la pestaña de chat y el paquete completo, y conocer los criterios de revisión del contenido.

## Qué hacer si el APNG sigue superando 1 MB

Simplifica los degradados, los efectos complejos o las zonas grandes con movimiento en tu editor de animación. Usa menos fotogramas, mantén un mínimo de cinco y ajusta su duración para que el tiempo de reproducción siga siendo válido. Exporta en RGB o RGBA con fondo transparente y vuelve a comprobar el archivo. Si partes de un GIF, usa el [Convertidor de GIF a APNG](/es/tools/gif-to-apng-converter/). Si ya tienes imágenes separadas para cada fotograma, usa el [Creador de APNG](/es/tools/apng-maker/).

## Convierte una imagen en arte ASCII

Elige un archivo PNG, JPEG o WebP sin animación, o prueba el ejemplo. Ajusta el ancho al lugar donde pegarás el texto. Empieza con 80 caracteres para una terminal o prueba 120 para una imagen más detallada. Copia el resultado o descarga un archivo de texto sin formato.

Una silueta definida sobre un fondo sencillo suele funcionar mejor que una escena recargada. Usa el [recortador de imágenes](/es/tools/image-cropper/) para eliminar distracciones o centrarte en un rostro.

## Cómo se convierte la imagen en texto

Cada carácter representa el brillo de una pequeña región. Sobre un fondo claro, las zonas oscuras usan caracteres densos como `@` y `#`. Las zonas claras usan puntos o espacios. Invierte la asignación para texto claro sobre fondo oscuro. Las zonas transparentes se mezclan con el fondo elegido.

La mayoría de los caracteres monoespaciados son más altos que anchos. El conversor trata cada celda como si fuera el doble de alta que de ancha. Una imagen cuadrada con 80 caracteres de ancho produce por tanto 40 filas. La salida está limitada a 320 filas.

## Mantén la imagen alineada

Usa una fuente monoespaciada y conserva los espacios y saltos de línea. Para un README en Markdown, pega el arte dentro de un bloque de código delimitado. Si las líneas se ajustan, reduce el ancho. El archivo TXT solo contiene caracteres, por lo que usa los colores y la fuente de tu editor.

Para crear letras grandes a partir de una frase, prueba el [generador de arte ASCII](/es/tools/ascii-art-generator/). Para extraer palabras escritas de una imagen, usa [Imagen a texto (OCR)](/es/tools/image-to-text-converter/).

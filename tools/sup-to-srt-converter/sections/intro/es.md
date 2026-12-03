## Cómo convertir subtítulos Blu-ray SUP o PGS a SRT con OCR

1. Abre un archivo `.sup` o `.pgs` exportado de una pista de subtítulos Blu-ray. La herramienta lee sus imágenes y códigos de tiempo en tu dispositivo.
2. Elige el idioma que aparece en las imágenes y selecciona **Reconocer texto**. El navegador carga el motor de OCR y los datos del idioma y procesa las imágenes en tu dispositivo.
3. Usa **Anterior**, **Siguiente** o **Ir al subtítulo** para comparar cada imagen con el texto y corregirlo. Selecciona **Descargar SRT** para guardar los subtítulos revisados con sus tiempos originales.

## ¿Por qué necesitan OCR los subtítulos PGS?

PGS guarda cada subtítulo como un mapa de bits. Las palabras están dibujadas en la imagen y, para escribirlas en un archivo SRT, hay que extraer primero los caracteres. El OCR lee las letras de cada imagen. Revisa la ortografía, la puntuación y los saltos de línea, especialmente en textos ornamentados, carteles y créditos. Si el OCR omite un subtítulo, puedes escribirlo a mano. Si vuelves a ejecutar el OCR, se rellenan las entradas vacías y se conserva el texto existente.

## ¿Qué ocurre con los tiempos de los subtítulos?

El conversor toma del archivo original los tiempos de aparición y desaparición y los escribe en el SRT con precisión de milisegundos. Por ejemplo, si una imagen aparece de `00:00:01,023` a `00:00:03,017`, el SRT exportado conserva ese intervalo. Se omiten los subtítulos sin texto o sin tiempo de fin. El SRT guarda texto y marcas de tiempo, así que se pierden la posición en pantalla, los colores y los estilos tipográficos.

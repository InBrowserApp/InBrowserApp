## Comprobar una fuente con el texto que vas a usar

Localiza caracteres chinos, kanas japoneses, acentos y símbolos que falten antes de aprobar una prueba de impresión o publicar una fuente web. Abre un archivo TTF, OTF, WOFF o WOFF2 y pega el texto definitivo. La fuente y el texto se leen en tu navegador.

## Encontrar y copiar los caracteres que faltan

Usa **Elegir archivo de fuente** para abrir el archivo exacto que se entregará, como el WOFF2 con un subconjunto de caracteres que utiliza tu sitio. Pega el contenido en **Texto para comprobar** o selecciona **Insertar texto de ejemplo** para probar varios sistemas de escritura y símbolos.

El resultado muestra cada carácter que falta una sola vez, junto con su punto de código Unicode y el número de apariciones. Elige **Copiar caracteres que faltan** para comprobar otra fuente o compartir la lista con el equipo de diseño. Por ejemplo, si `漢` aparece dos veces y no tiene correspondencia en la fuente, el resultado muestra `U+6F22` y dos apariciones.

## Interpretar la cobertura y las fuentes de sustitución

La herramienta busca cada punto de código Unicode en la tabla de correspondencias de la fuente seleccionada. Se omiten los espacios, los caracteres de control y los caracteres ignorables de forma predeterminada, como los selectores de variación. Cuando un acento combinante aparece por separado en el texto, se comprueba como un punto de código independiente.

El navegador o el editor puede mostrar un carácter ausente con una fuente de sustitución. Usa el informe para detectar esas carencias y revisa después una prueba en la maquetación definitiva para comprobar las ligaduras, las secuencias de emojis, las variantes y otros efectos de composición de glifos.

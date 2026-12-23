## Cómo invertir los colores de una imagen

Elige un PNG, JPEG o WebP estático, arrástralo aquí o pega una imagen del portapapeles. Compara el original con el negativo y descarga el PNG invertido con las dimensiones originales en píxeles. El procesamiento permanece en el navegador.

Úsalo para convertir una captura oscura en una impresión clara, invertir dibujos de línea en blanco y negro o previsualizar un negativo escaneado en blanco y negro. Todos los colores cambian. Para ajustar solo un color, usa el [reemplazador de colores de imagen](/es/tools/image-color-replacer/).

## ¿Qué ocurre con cada píxel?

Para cada canal rojo, verde y azul, resta su valor de 8 bits de 255. El negro se vuelve blanco, el rojo cian y `RGB(32, 100, 220)` se convierte en `RGB(223, 155, 35)`. La imagen conserva su orientación.

La opacidad no cambia. Las zonas totalmente transparentes siguen siendo invisibles. La conversión de color del navegador y el redondeo en bordes translúcidos pueden cambiar ligeramente los valores RGB. El PNG contiene los píxeles renderizados. No se copian los metadatos originales de la cámara.

## ¿Puedo convertir un negativo de película en positivo?

Invertir un escaneo monocromo produce una imagen positiva. La película en color suele tener una máscara naranja que la inversión simple no puede corregir. Para un escaneo monocromo con negros desvaídos, ajusta el [brillo y contraste](/es/tools/image-brightness-contrast/) después de invertir.

Usa archivos de hasta 64 MiB y 16 megapíxeles, sin superar 8192 píxeles por lado. Para archivos mayores, [cambia el tamaño de la imagen](/es/tools/image-resizer/) primero.

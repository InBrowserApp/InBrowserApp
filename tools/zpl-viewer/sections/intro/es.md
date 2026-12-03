## Previsualiza etiquetas de envío ZPL antes de imprimir

ZPL (Zebra Programming Language) describe el texto, los códigos de barras y los gráficos que imprime una impresora térmica. Abre un archivo `.zpl` o `.txt` exportado por un sistema de envíos o almacén, o pega el código directamente. Selecciona **Cargar ejemplo** para probar una etiqueta de envío de 4 × 6 pulgadas. Los archivos y las etiquetas se procesan en tu navegador.

## Ajusta el tamaño de etiqueta y los DPI de la impresora

Introduce el ancho y el alto del rollo en pulgadas o milímetros, selecciona la resolución de la impresora y elige **Previsualizar etiquetas**. Por ejemplo, una etiqueta de 4 × 6 pulgadas a 203 DPI ocupa 812 × 1.218 puntos de impresora. Las posiciones ZPL se expresan en puntos, por lo que el mismo código puede ocupar otro espacio a 300 DPI.

Comprueba que los códigos de barras y el texto quepan en la zona blanca. Si el contenido llega al borde, revisa el tamaño del material y la resolución, y después comandos como `^FO` (origen del campo), `^PW` (ancho de impresión) y `^LL` (longitud de etiqueta). Las etiquetas que usan fuentes, gráficos o formatos guardados solo en la impresora pueden verse diferentes en la vista previa.

## Convierte ZPL en un PDF del tamaño de la etiqueta

Después de revisar la vista previa, selecciona **Descargar PDF**. El PDF contiene una etiqueta por página con las dimensiones físicas introducidas. Para imprimirlo, elige **Tamaño real** o **100 %** para conservarlas. Si el archivo contiene varias etiquetas, usa los controles de vista previa para revisar cada una antes de descargar.

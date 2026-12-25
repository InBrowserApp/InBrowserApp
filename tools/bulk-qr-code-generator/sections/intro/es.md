## Cómo generar códigos QR a partir de una lista o una hoja de cálculo

Pega un enlace, un número de entrada o un identificador de activo por línea. Para dar nombre a los archivos, copia dos columnas juntas de Excel o de Hojas de cálculo de Google. Pon el nombre en la primera columna y el contenido que se leerá al escanear el código en la segunda. Omite la fila de encabezados. La tabulación entre las dos celdas separa el nombre del valor.

Por ejemplo, si la primera fila contiene `Desk 7` y `https://example.org/7`, el primer archivo PNG se llamará `001-Desk 7.png`. Al escanear el código, solo obtendrás la URL. Si pegas una sola columna de valores, los archivos tendrán nombres como `001.png`. La numeración permite distinguir archivos con nombres repetidos. El generador omite las líneas en blanco y sustituye los caracteres que podrían causar problemas en los nombres de archivo.

## ¿Qué formato elijo, PNG o SVG?

Las imágenes PNG miden 768 × 768 píxeles y funcionan bien en documentos y diapositivas. Elige SVG para cambiar el tamaño de los códigos al imprimirlos sin que los bordes pierdan nitidez. Conserva el margen blanco alrededor de cada código. Para imprimir una hoja con texto debajo de cada código, usa la herramienta [Etiquetas con códigos de barras y QR en lote](/es/tools/bulk-barcode-label-generator/).

## Comprueba los códigos antes de compartirlos

Estos códigos QR son estáticos. El navegador codifica directamente el texto que introduces sin abrir enlaces ni crear redirecciones. Si quieres cambiar la dirección codificada, tendrás que generar una imagen nueva. Cualquier persona que tenga la imagen podrá leer su contenido.

Para limitar el uso de memoria, cada lote admite hasta 500 filas. Escribe cada valor en una sola línea y sin tabulaciones. Con el nivel M de corrección de errores, el límite es de 2331 bytes por código. Cada carácter que no pertenece al conjunto ASCII puede ocupar varios bytes en UTF-8. Cuanto más corto sea el valor, menos denso será el código. Antes de imprimir todo el lote, prueba algunas imágenes a su tamaño final con el [Lector de códigos QR](/es/tools/qr-code-reader/).

## Convertir texto a binario y viceversa

Escribe en cualquiera de los campos. El texto se convierte en una secuencia de bytes UTF-8 escritos con ceros y unos. Pega una cadena binaria para decodificarla en la otra dirección. Usa **Quitar espacios** para obtener una cadena continua o **Agrupar bytes** para bloques de ocho bits. La conversión se realiza en tu navegador.

Por ejemplo, `Hi` se convierte en `01001000 01101001`. El primer byte es 72 en decimal, el código ASCII de `H`. El segundo es 105, el código de `i`. Conserva los ceros iniciales para que cada byte tenga ocho bits.

## ¿Cuántos bits hay en un carácter?

Cada carácter ASCII usa un byte en UTF-8. Otros caracteres Unicode pueden necesitar más. Por ejemplo, `é` se convierte en `11000011 10101001` y `😀` ocupa cuatro bytes, o 32 bits. Un símbolo visible también puede contener varios puntos de código Unicode.

Un espacio en el texto es un dato y se convierte en `00100000`. Los espacios, tabulaciones y saltos de línea del campo binario son separadores y se ignoran al decodificar. Al editar el texto, los saltos de línea CRLF y CR se normalizan a LF.

## ¿Por qué falla la decodificación de una cadena binaria?

Comprueba que el número de bits sea múltiplo de ocho y que los bytes formen UTF-8 válido. Por ejemplo, `11111111` es un byte completo, pero no puede aparecer en texto UTF-8. El conversor procesa hasta 65.536 bytes por vez.

Para convertir un número como `72` a base dos, usa el [conversor de bases numéricas](/es/tools/number-base-converter/). Aquí el texto `72` tiene dos caracteres, por lo que produce `00110111 00110010`. Para una representación más compacta de los bytes como texto, prueba [Base64](/es/tools/base64-encoder-decoder/).

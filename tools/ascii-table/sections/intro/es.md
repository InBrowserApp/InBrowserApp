## Cómo leer la tabla ASCII

Para encontrar el mismo carácter, busca `A` o su código en decimal (`65`), hexadecimal (`0x41`), octal (`0o101`) o binario (`0b01000001`). Al buscar una sola letra, se distingue entre mayúsculas y minúsculas. La `a` minúscula tiene el código 97. Al dígito `7` le corresponde el código 55, mientras que el código 7 corresponde a BEL.

ASCII utiliza siete bits. La columna de valores binarios añade un cero a la izquierda para mostrar un byte completo. Para convertir cadenas más largas, usa el [Conversor de texto a binario](/es/tools/text-to-binary-converter/).

## Tabulaciones, espacios y finales de línea

Los códigos del 0 al 31 y el 127 (DEL) corresponden a caracteres no imprimibles. Los caracteres imprimibles van desde el espacio (32) hasta `~` (126). La tabulación horizontal (HT) es un solo carácter con el código 9, aunque parezca que hay varios espacios.

En Unix, las líneas terminan con LF (10). En Windows, los archivos de texto suelen usar CR (13) seguido de LF (10). Al copiar las filas, estos caracteres y el espacio se representan con abreviaturas para que puedas identificarlos.

## ¿Qué ocurre con los códigos superiores a 127?

No existe una tabla única de ASCII extendido. En Windows-1252, el byte 0x80 representa el símbolo del euro. En UTF-8, ese mismo símbolo ocupa tres bytes, `E2 82 AC`. UTF-8 conserva los 128 valores originales de ASCII.

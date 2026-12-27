## Cómo convertir tabulaciones en espacios

Pega el código y usa el ancho de tabulación de tu editor. **Solo sangría** cambia los espacios y tabulaciones anteriores al primer carácter distinto de cada línea. Conserva las tabulaciones dentro de comentarios, texto y datos. Desactívalo para convertir también las que separan columnas en un informe de texto plano.

Con una fuente monoespaciada los textos pueden parecer idénticos. Comprueba el recuento bajo el resultado. Copia el texto o descarga un archivo UTF-8. El navegador normaliza los finales de línea a LF.

## Por qué una tabulación puede ocupar menos de cuatro espacios

Con ancho 4 y contando desde cero, las posiciones de tabulación están en las columnas 4, 8, 12 y así sucesivamente. Una tabulación avanza a la siguiente posición. `→` representa una tabulación y `·` un espacio.

- `→item` se convierte en `····item`.
- `··→item` también se convierte en `····item` porque ya hay dos columnas ocupadas.
- Sin limitar la conversión a la sangría, `name→42` pasa a `name····42`. La tabulación avanza de la columna 4 a la 8.

## Volver a convertir espacios en tabulaciones

Elige **Espacios a tabulaciones** para acortar series de espacios normales. Con ancho 4, seis espacios iniciales se convierten en una tabulación y dos espacios. Los espacios individuales entre palabras se conservan. Al expandir de nuevo se recuperan las posiciones, aunque puede variar la combinación de caracteres.

Cada punto de código Unicode cuenta como una columna. Un terminal puede mostrar de otra forma los caracteres anchos, emojis y marcas combinantes. La entrada se trata como texto plano. Revisa los literales de cadena, los archivos tabulados y las recetas de Makefile antes de guardar, pues las tabulaciones pueden tener significado.

[Localiza caracteres invisibles](../unicode-invisible-character-checker/) o [elimina espacios sobrantes](../remove-extra-spaces/) en textos corridos.

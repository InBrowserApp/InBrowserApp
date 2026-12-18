## Cómo invertir texto

Pega el texto y elige qué invertir. El resultado se actualiza al escribir. Usa **Copiar resultado** para pegarlo en un documento o una hoja de cálculo. El texto permanece en tu navegador.

- **Todo el texto** se lee desde el último carácter hasta el primero, incluidos los saltos de línea. Por ejemplo, `Hello!` se convierte en `!olleH`.
- **Caracteres de cada línea** escribe cada línea al revés sin moverla. Úsalo para una columna de cadenas cortas.
- **Orden de palabras de cada línea** convierte `one two three` en `three two one`. Las palabras son grupos de caracteres sin espacios. La puntuación acompaña a la palabra y los espacios, incluidas tabulaciones y espacios repetidos, conservan su orden.
- **Orden de líneas** coloca la última fila primero. Por ejemplo, invierte un registro para leer primero la entrada más antigua. Se conservan las filas vacías y duplicadas. En este modo, el salto de línea final permanece al final.

## ¿Qué ocurre con los emojis y el texto de derecha a izquierda?

La inversión de caracteres usa los límites de grafemas Unicode del navegador. Una letra y su acento combinado, o un emoji con un tono de piel, suelen moverse como una unidad. Los campos de texto normalizan los saltos de línea a LF.

La inversión cambia el orden almacenado de los caracteres. El navegador sigue aplicando las direcciones de lectura normales al texto que mezcla árabe, hebreo, latín y números.

Para ordenar una lista alfabéticamente, usa el [ordenador de líneas de texto](/es/tools/text-line-sorter/). Para colocar elementos en orden aleatorio, prueba el [aleatorizador de listas](/es/tools/list-randomizer/).

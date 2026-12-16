## Cómo comprobar un sudoku sin ver la solución

Selecciona una casilla e introduce un número con el panel numérico o el teclado. Usa las flechas para moverte y la tecla Retroceso o Supr para borrar. Elige **Comprobar sudoku** para saber si hay una única solución. La cuadrícula se mantiene tal como la introdujiste.

Si solo quieres una pista, selecciona una casilla vacía y pulsa **Revelar una casilla**. Si ya contiene un número, se rellena la siguiente casilla vacía. Elige **Resolver sudoku** para ver la solución completa. En ambos casos puedes volver a las pistas originales.

## Pegar un sudoku como texto

Usa una línea de 81 caracteres o nueve líneas de nueve. Empieza arriba a la izquierda y lee cada fila de izquierda a derecha. Escribe `0` o `.` en las casillas vacías. Los espacios y los saltos de línea se ignoran. Por ejemplo, `53..7....` y `530070000` representan la misma primera fila.

Al cargar la cuadrícula se sustituye el sudoku actual. Puedes copiar la solución completa en nueve líneas de dígitos.

## Cómo interpretar el resultado

En un sudoku clásico, los números del 1 al 9 deben aparecer una sola vez en cada fila, columna y bloque de 3×3. Una repetición indica un conflicto directo. También puede haber sudokus sin solución aunque no se repita ningún número a simple vista. Si aparece una contradicción, compara las pistas con el original.

Si hay una única solución, cada casilla vacía admite un solo valor que permita completar correctamente el sudoku. Cuando hay varias soluciones, la cuadrícula queda intacta. Comprueba si te faltó alguna pista al copiarla.

La búsqueda prueba distintas posiciones y se detiene al encontrar una segunda solución. Para evitar que los casos difíciles bloqueen la página, se limita la búsqueda. Si se alcanza el límite, el resultado queda sin determinar. El cálculo se realiza en tu navegador y solo aplica las reglas clásicas, sin restricciones de diagonales ni las sumas de las jaulas del sudoku killer.

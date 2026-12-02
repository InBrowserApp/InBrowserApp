## Crea una tabla de verdad y un mapa de Karnaugh

Elige dos, tres o cuatro variables. Selecciona una salida en la tabla de verdad o en el mapa de Karnaugh para alternar entre `0`, `1` y `X`. Ambas vistas se actualizan a la vez. Los números pequeños del mapa son los índices de fila de la tabla de verdad. Por ejemplo, la casilla `5` del mapa de cuatro variables corresponde a `A B C D = 0 1 0 1`.

Elige **Suma de productos** (SOP) o **Producto de sumas** (POS) para ver una expresión booleana mínima. Selecciona un grupo para resaltar sus casillas y usa **Copiar expresión** para guardar el resultado en el portapapeles. **Borrar** pone a `0` todas las salidas de la tabla actual. Al cambiar el número de variables, se conserva la tabla de cada tamaño. Usa **Deshacer** para recuperar la tabla anterior después de cambiar un valor, borrar la tabla o cargar un ejemplo.

## Prueba un grupo que une los bordes del mapa

En el ejemplo inicial de cuatro variables, las casillas con `1` son `0, 2, 5, 7, 8, 10, 13, 15`. Las cabeceras de filas y columnas siguen el orden del código Gray `00, 01, 11, 10`, así que entre dos casillas adyacentes solo cambia un bit de entrada. Los bordes izquierdo y derecho se consideran adyacentes, al igual que el superior y el inferior.

Las cuatro esquinas comparten `B = 0` y `D = 0`, lo que da el término `B'D'`. Las casillas `5, 7, 13, 15` comparten `B = 1` y `D = 1`, lo que da `BD`. Juntos se simplifican a `B'D' + BD`, que resulta verdadero siempre que `B` y `D` coincidan.

## ¿Qué son SOP, POS y los valores indiferentes?

La **suma de productos (SOP)** agrupa las casillas con `1`. Cada grupo da un término AND, y los términos se unen con OR. El **producto de sumas (POS)** agrupa las casillas con `0`. Cada grupo da un término OR, y los términos se unen con AND. El apóstrofo indica negación, así que `B'` equivale a NOT B.

Asigna `X` a una salida si cualquiera de los dos valores es válido para esa combinación de entradas. Un grupo puede aprovechar esas casillas si permiten reducir el número de términos o el número de apariciones de las variables. El simplificador minimiza primero el número de términos y después el de apariciones de las variables. Distintas expresiones pueden alcanzar el mismo mínimo.

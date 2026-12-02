## Abre y reproduce una partida de go desde un archivo SGF

Abre un archivo `.sgf` o pega una partida de go y selecciona **Cargar SGF**. Usa los botones de navegación para recorrer la partida. Cuando una posición tenga varias continuaciones, elige la variante que quieras seguir. El editor conserva las piedras colocadas para definir posiciones, las piedras de hándicap, los pases y los comentarios del archivo.

## Registra jugadas, variantes y comentarios

Elige un tablero de 9×9, 13×13 o 19×19 para una nueva partida. Selecciona una intersección para colocar una piedra del color al que le toca jugar o elige **Pasar** para ceder el turno. Puedes volver a una posición anterior y jugar en otro punto para crear una variante. Usa **Comentario de la posición** para explicar una jugada o añadir una nota para una clase. Selecciona **Descargar SGF** para guardar todo el árbol de variantes o copia el SGF para abrirlo en un visor de go o una herramienta de análisis.

## ¿Qué es SGF (Smart Game Format)?

SGF es un formato de texto para registrar partidas de juegos de mesa. Una partida de go guarda en un árbol las jugadas, las posiciones configuradas, los comentarios y las variantes. En este ejemplo de 9×9, las negras juegan en el centro y las blancas tienen dos continuaciones posibles.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

El editor procesa los archivos en tu navegador. Admite una partida de go a la vez en un tablero cuadrado de hasta 25×25.

## Prepara una posición de ajedrez y copia su FEN

Abre **Configurar posición** para colocar piezas, reorganizar la posición actual o empezar con el tablero vacío. Indica a quién le toca mover y configura los derechos de enroque cuando el rey y la torre estén en sus casillas iniciales. Copia la FEN resultante para un problema, una clase o un tablero de análisis. Para importar una posición de otra herramienta, pega su FEN y selecciona **Cargar FEN**.

La FEN (notación de Forsyth–Edwards) describe una sola posición. Sus seis campos indican la disposición de las piezas, a quién le toca mover, los derechos de enroque, la casilla de destino de una posible captura al paso, el contador de medias jugadas y el número de jugada completa. Este ejemplo muestra la posición tras `1. e4` de las blancas desde la posición inicial.

```text
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1
```

## Reproduce, registra y edita partidas en PGN

En **Partida**, pega un PGN o abre un archivo `.pgn`. Selecciona una jugada de la lista o usa los botones de navegación para reproducir la línea principal. Puedes editar las etiquetas, los comentarios y las jugadas en el texto PGN y volver a cargarlo para comprobar los cambios. Al exportar se conserva el texto de origen, incluidos los comentarios y las variantes.

Para registrar una partida, selecciona una pieza y una casilla de destino resaltada. Puedes añadir jugadas al final de la línea principal. Para registrar una partida desde una FEN personalizada, cárgala en **Configurar posición** y selecciona **Jugar desde esta posición**. Copia la partida o selecciona **Descargar PGN** para guardarla como archivo `.pgn`.

## ¿Cuándo conviene usar FEN o PGN?

Usa FEN para compartir una sola posición del tablero. Usa PGN (Portable Game Notation) para compartir la secuencia de jugadas y detalles opcionales como los nombres de los jugadores y los comentarios. El editor admite una partida de ajedrez estándar a la vez y procesa las posiciones y los archivos en tu navegador.

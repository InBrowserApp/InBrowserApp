## ¿Cuántos puntos Elo puedes ganar o perder?

Introduce el Elo de ambos jugadores antes de la partida y elige el factor K de cada uno. Busca la fila correspondiente a una victoria de A, unas tablas o una victoria de B. Cada celda muestra el nuevo Elo y la variación en puntos. Intercambia los jugadores para ver el mismo enfrentamiento desde el otro lado.

Por ejemplo, si A tiene 1600 puntos y B tiene 1400, la puntuación esperada de A es de aproximadamente el **75,97 %**. Con K igual a 20 para ambos, A gana **4,81** puntos si vence, pierde **5,19** si hace tablas o pierde **15,19** si sufre una derrota. Cuando los factores K coinciden, la variación de B tiene la misma magnitud y el signo contrario.

## Puntuación esperada y fórmula del Elo

Si A y B representan los valores de Elo, la puntuación esperada de A es `E = 1 / (1 + 10^((B − A) / 400))`. La del otro jugador es `1 − E`. Con el mismo Elo, la puntuación esperada de cada jugador es de medio punto. Si puede haber tablas, la puntuación esperada incluye la mitad de la probabilidad de hacer tablas. Por sí sola no permite saber la probabilidad de ganar.

Una victoria vale 1 punto, unas tablas 0,5 y una derrota 0. La variación del Elo es `K × (score − E)`, donde score es la puntuación obtenida. Súmala al Elo inicial. Cuanto mayor sea K, más cambiará el Elo para un mismo resultado. Con factores K distintos, los puntos ganados y perdidos pueden diferir.

## ¿Qué factor K debes usar?

Usa el valor que fije tu club o la competición. El ejemplo usa 20. La calculadora aplica la escala de 400 puntos sin limitar la diferencia de Elo. Al finalizar el cálculo, redondea los valores mostrados a dos decimales. Una variación muy pequeña puede redondearse a cero.

Las clasificaciones oficiales de ajedrez pueden usar tablas de puntuación, límites y actualizaciones por períodos de evaluación. Algunas plataformas en línea usan Glicko u otros sistemas. Para un evento del club, también puedes preparar un [calendario de torneos](../tournament-bracket-scheduler/) y usar el [reloj de ajedrez](../online-chess-clock/).

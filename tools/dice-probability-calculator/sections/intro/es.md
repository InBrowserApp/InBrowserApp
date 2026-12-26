## ¿Qué probabilidad hay de sacar un 7 con dos dados?

Elige el número de dados, el número de caras de cada dado y una suma objetivo. La notación `2d6` significa dos dados de seis caras. Cada dado es equilibrado, las tiradas son independientes y las caras están numeradas desde 1 hasta el número de caras.

Dos dados de seis caras tienen **36 resultados ordenados equiprobables**. Seis suman 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) y (6, 1). Eso equivale a **6 de 36**, o aproximadamente **16,67 %**. La suma 12 solo tiene un resultado: (6, 6).

## ¿Exactamente, al menos o como máximo?

- **Exactamente 7** cuenta solo las tiradas que suman 7.
- **Al menos 7** incluye del 7 al 12. Es útil cuando un juego exige una tirada mínima para tener éxito.
- **Como máximo 7** incluye del 2 al 7. Úsalo para una tirada que debe ser igual o inferior a un límite.

Ambos intervalos incluyen el 7 y tienen 21 resultados favorables de 36 cada uno. Al sumar las dos probabilidades, el 7 se cuenta dos veces.

## Cómo se calcula la distribución

La calculadora comienza con una forma de obtener cada cara. Para cada dado adicional combina cada suma anterior con todas las caras posibles y suma los recuentos de las sumas iguales. Las barras comparan la frecuencia de cada suma con la de la suma más frecuente. Los recuentos son exactos y los porcentajes mostrados están redondeados.

Por ejemplo, con `4d6` hay 10 formas de sacar 22 entre 1.296 resultados posibles, aproximadamente un 0,77 %. Para una tirada aleatoria, prueba el [lanzador de dados](/es/tools/dice-roller/). Para contar las veces que aparece una cara concreta en tiradas repetidas, usa el modelo binomial de la [calculadora de distribución de probabilidad](/es/tools/probability-distribution-calculator/).

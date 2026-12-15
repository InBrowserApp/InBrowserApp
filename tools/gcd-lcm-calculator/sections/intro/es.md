## Cómo calcular el MCD y el MCM de varios números

Introduce dos o más números enteros o pega una columna de una hoja de cálculo. Los espacios, las comas y los saltos de línea separan los valores. Por eso, para introducir mil doscientos, escribe `1200`. La calculadora actualiza ambos resultados mientras escribes. Despliega **Pasos del cálculo** para ver cómo influye cada número en los resultados.

Prueba con `12, 18, 24`. El máximo común divisor (MCD) es **6** y el mínimo común múltiplo (MCM) es **72**.

## ¿Cuándo uso el MCD y cuándo el MCM?

**Formar grupos iguales.** Con 12 lápices, 18 pegatinas y 24 tarjetas puedes preparar como máximo 6 bolsas idénticas sin que sobre nada. En cada bolsa van 2 lápices, 3 pegatinas y 4 tarjetas. El MCD es el mayor número que divide las tres cantidades sin dejar resto.

**Saber cuándo vuelven a coincidir varios horarios.** Tres autobuses salen a la vez y tienen frecuencias de 12, 18 y 24 minutos, respectivamente. Vuelven a salir juntos por primera vez 72 minutos después. El MCM de varios enteros positivos es el menor múltiplo positivo que tienen en común. También permite hallar el mínimo común denominador de fracciones como `1/12`, `1/18` y `1/24`. La [Calculadora de fracciones](/es/tools/fraction-calculator/) suma dos fracciones a la vez. Suma las dos primeras y añade la tercera al resultado. También puedes simplificar la suma.

## Cómo se calculan los dos resultados

El algoritmo de Euclides usa los restos de divisiones sucesivas para hallar el MCD. Con 18 y 12, las divisiones son `18 = 1 × 12 + 6` y `12 = 2 × 6 + 0`. El último resto distinto de cero es 6. Para hallar el MCM, divide uno de los números entre 6 y multiplica por el otro. Así obtienes `12 ÷ 6 × 18 = 36`.

Al añadir el siguiente número, continúa cada cálculo por separado. El MCD de 6 y 24 sigue siendo 6. Para hallar el MCM de **36** y **24**, usa el MCD de esos dos números, que es 12. El resultado es `36 ÷ 12 × 24 = 72`.

## ¿Qué pasa con los números negativos y el cero?

La calculadora usa valores absolutos, así que para `-12, 18` el MCD es 6 y el MCM es 36. Si algún número es cero, el MCM es cero. El MCD de 0 y 18 es 18. Si todos los números son cero, por convenio la calculadora da 0 en ambos casos. Los cálculos con enteros conservan todas las cifras, incluso al copiar resultados muy grandes.

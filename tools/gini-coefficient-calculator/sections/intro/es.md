## ¿Cómo calculo el coeficiente de Gini a partir de una lista?

Introduce una vez cada observación no negativa, incluidos los ceros. Si tu hoja de cálculo ya cuenta las repeticiones, elige «Valores y frecuencias». La fila `10;2` representa dos observaciones de valor 10 cada una. Una frecuencia de 0 no añade observaciones. En la primera columna va el valor individual, no la suma del grupo.

Los cinco valores 0, 10, 10, 20 y 60 suman 100. En la escala de 0 a 1, el **coeficiente de Gini es 0,52**. En la escala de 0 a 100, el índice de Gini es 52. Multiplicar todos los valores por el mismo factor positivo mantiene ambos resultados.

## ¿Cómo interpreto la curva de Lorenz y la participación por decil?

El eje horizontal muestra la proporción acumulada de observaciones ordenadas de menor a mayor. El vertical indica qué parte del total representan. En el ejemplo, el 40 % inferior reúne el 10 % del total y el 20 % superior concentra el 60 %. Cuanto más se aleja la curva por debajo de la diagonal, mayor es la concentración.

Los deciles delimitan diez grupos con el mismo número de observaciones. Con cinco observaciones, el punto medio cae dentro de la tercera. La mitad inferior representa el **15 %** del total al incluir la mitad del tercer valor. El CSV empieza en el origen y contiene las coordenadas de la curva para cada valor distinto.

## ¿Por qué el coeficiente de Gini es menor que 1 si una persona lo tiene todo?

La calculadora usa la fórmula poblacional. Resta de 1 el doble del área bajo la curva de Lorenz. Para n observaciones con el mismo peso, el máximo es `(n − 1) / n`. Con cinco observaciones, cuatro ceros y un valor positivo dan 0,8. No se aplica ninguna corrección para muestras pequeñas.

Los valores positivos idénticos dan 0. Si todos son cero, las proporciones quedan indefinidas. El cálculo excluye los valores negativos. Sumar una constante a todos los valores para eliminar los negativos cambia el resultado. Al comparar ingresos, mantén el mismo periodo, la misma población y la misma definición de ingreso.

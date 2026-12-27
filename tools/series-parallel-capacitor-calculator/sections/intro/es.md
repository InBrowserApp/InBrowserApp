## Cómo calcular la capacitancia equivalente

Introduce el valor impreso en cada condensador y elige su unidad. Añade una fila por cada componente adicional. Ambos resultados se actualizan a la vez para que puedas comparar las dos formas de conectar los mismos componentes. Si un condensador cerámico lleva la marca `104`, la [calculadora de códigos de condensadores](../capacitor-code-calculator/) la interpreta como 100 nF.

Por ejemplo, 100 nF y 0,1 µF son iguales porque 1 µF equivale a 1000 nF. Al conectar estos dos condensadores en serie se obtienen **50 nF** y en paralelo **200 nF**. Esto ayuda a elegir componentes para un [circuito temporizador RC](../rc-time-constant-calculator/).

## ¿Qué fórmula se aplica?

Usa la misma unidad para todos los valores al calcular a mano.

- **En serie**, los condensadores forman un solo camino sin ramificaciones entre ellos. Suma los inversos y calcula el inverso de la suma. Para dos condensadores, `C = C1 × C2 / (C1 + C2)`. El resultado es menor que el condensador más pequeño.
- **En paralelo**, cada condensador se conecta a los mismos dos nodos. Las capacitancias se suman directamente, por lo que `C = C1 + C2 + …`. El resultado es mayor que el condensador más grande.

En un circuito mixto, sustituye un grupo conectado totalmente en serie o en paralelo por su capacitancia equivalente. Repite el proceso con los demás grupos.

## ¿Puedo sumar las tensiones nominales?

Esta calculadora usa capacitancias ideales. No determina una tensión de funcionamiento segura. En paralelo, cada componente recibe toda la tensión aplicada. En serie, la tensión puede repartirse de forma desigual debido a diferencias en las capacitancias y las corrientes de fuga. Consulta las hojas de datos de los componentes antes de construir un circuito.

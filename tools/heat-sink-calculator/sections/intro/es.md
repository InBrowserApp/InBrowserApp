## ¿Qué disipador de calor necesito?

Usa la resistencia térmica máxima para preseleccionar disipadores para un solo semiconductor de potencia a carga constante. Cuanto menor sea el valor en °C/W, menor será el aumento de temperatura para el mismo flujo de calor. El valor numérico es el mismo en K/W. Compara los datos para el caudal de aire y la orientación de montaje previstos dentro de la caja.

Introduce la **potencia disipada en forma de calor**. La potencia entregada a la carga es una magnitud distinta. Por ejemplo, un regulador lineal con una caída de 5 V a 2 A disipa unos 10 W si se desprecia su propio consumo de corriente. Para una carga resistiva, la [calculadora de la ley de Ohm](../ohms-law-calculator/) puede ayudarte a obtener la potencia.

Usa la temperatura máxima del aire prevista cerca del disipador. Fija un límite de diseño inferior a la temperatura máxima absoluta de unión del componente. Busca el valor de **RθJC** para la superficie del encapsulado en contacto con el disipador. Usa **RθCS** para la almohadilla o pasta térmica y el contacto de montaje. La resistencia de unión a ambiente no sustituye a ninguno de estos valores.

## ¿Cómo se calcula la resistencia térmica del disipador?

La resistencia máxima admisible entre el disipador y el ambiente es `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Con 10 W, aire a 40 °C, un límite de unión de 100 °C, 1,5 °C/W entre la unión y el encapsulado y 0,5 °C/W en la interfaz, el disipador debe tener una resistencia de **4 °C/W o menos**. Si hace falta redondear el máximo mostrado, se redondea hacia abajo.

Introduce 3 °C/W para comprobar las temperaturas con ese disipador. A partir de 40 °C, suma 30 °C en el disipador, 5 °C en la interfaz y 15 °C en el interior del componente. La base del disipador alcanza 70 °C, el encapsulado 75 °C y la unión 90 °C. Queda un margen de 10 °C.

## ¿Cuándo es válida la estimación?

Este modelo en serie supone que casi todo el calor pasa por el encapsulado y el disipador. No contempla un flujo de calor importante por la placa de circuito impreso, disipadores compartidos ni pulsos breves. El caudal de aire, la presión de contacto y las pérdidas de potencia pueden variar durante el funcionamiento. Verifica las temperaturas en las condiciones más desfavorables antes de confiar en la estimación.

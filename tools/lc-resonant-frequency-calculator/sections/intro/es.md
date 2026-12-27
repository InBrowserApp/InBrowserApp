## Sintonizar un circuito LC

Elige la magnitud que quieres calcular e introduce los dos valores conocidos. Por ejemplo, una bobina de 10 µH y un condensador de 100 pF resuenan a unos **5,033 MHz**. Para sintonizar esa bobina a **5 MHz**, selecciona capacitancia e introduce 5 MHz y 10 µH. El valor ideal es aproximadamente **101,32 pF**. Usa la [calculadora de combinación de condensadores](../series-parallel-capacitor-calculator/) para probar los valores disponibles.

## ¿Cómo funciona la resonancia LC?

La energía pasa entre el campo magnético de la bobina y el campo eléctrico del condensador. En resonancia, las dos [magnitudes de reactancia](../reactance-calculator/) son iguales. Un circuito LC serie ideal tiene impedancia cero en resonancia, mientras que un circuito LC paralelo ideal tiene impedancia infinita.

- Frecuencia de resonancia en hercios — `f = 1 / (2π√(LC))`
- Inductancia en henrios — `L = 1 / ((2πf)²C)`
- Capacitancia en faradios — `C = 1 / ((2πf)²L)`

Duplicar solo uno de los valores divide la frecuencia por √2. Duplicar ambos la reduce a la mitad.

## ¿Cuánto pueden desplazar la frecuencia las tolerancias?

Elige la tolerancia simétrica de cada componente o ponla en 0 % para mantener fijo ese valor. Para 10 µH ±5 % y 100 pF ±10 %, la frecuencia mínima es de unos **4,683 MHz** con ambos valores al máximo. La máxima es de unos **5,443 MHz** con ambos al mínimo.

Estos son los límites del peor caso para el modelo ideal. Al calcular un componente, el intervalo usa su valor calculado sin redondear. La capacitancia parásita, las pérdidas de la bobina y la carga pueden modificar la respuesta medida. Para estudiar la resistencia y el ancho de banda, usa el [diagrama de Bode RLC](../rc-rlc-bode-plot/).

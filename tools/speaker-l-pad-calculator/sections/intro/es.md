## Cómo calcular un L-pad para un tweeter

Si un tweeter tiene 3 dB más de sensibilidad que un woofer en las mismas condiciones de ensayo, empieza con una atenuación de 3 dB. Introduce la impedancia del altavoz individual y la atenuación deseada como valor positivo. La calculadora obtiene dos resistencias que, en un modelo puramente resistivo, mantienen la impedancia de entrada igual a la del altavoz.

Conecta el L-pad a la salida de la sección de paso alto del [filtro de cruce](../speaker-crossover-calculator/). Los dos círculos de la izquierda son los terminales de entrada. Conecta R1 en serie con el altavoz y R2 directamente entre sus bornes. En el esquema, Z representa el altavoz. El L-pad no sustituye al filtro de paso alto.

## Ejemplo con un altavoz de 8 Ω

Para atenuar 6 dB, usa aproximadamente 3,99 Ω en serie y 8,04 Ω en paralelo. Si entran 10 W en el circuito, R1 disipa unos 4,99 W, R2 disipa unos 2,50 W y el altavoz recibe unos 2,51 W.

Para comprobar las resistencias que tengas a mano, elige «Comprobar resistencias» e introduce sus valores reales. Con R1 de 4 Ω y R2 de 8 Ω, el mismo altavoz recibe la mitad de la tensión de entrada. La atenuación es de unos 6,02 dB y la impedancia de entrada es de 8 Ω.

## Fórmulas y potencia nominal

Para una atenuación A en decibelios y una impedancia del altavoz Z, la relación de tensiones es `k = 10^(−A/20)`. Las resistencias ideales son `R1 = Z(1 − k)` y `R2 = Zk/(1 − k)`. Con otros valores, el paralelo de R2 y Z forma la rama inferior de un [divisor de tensión](../voltage-divider-calculator/). Suma R1 a la impedancia equivalente de esa rama para obtener la impedancia de entrada.

La impedancia real del altavoz varía con la frecuencia. Comprueba la carga que ven el filtro de cruce y el amplificador, mide la respuesta y ten en cuenta las tolerancias de los componentes. Usa resistencias de potencia con refrigeración adecuada y una potencia nominal superior a la disipación calculada. Sigue las indicaciones del fabricante sobre la reducción de la potencia admisible con la temperatura.

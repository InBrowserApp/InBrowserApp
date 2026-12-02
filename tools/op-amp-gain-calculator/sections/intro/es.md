## Calcula la ganancia de un operacional o elige la resistencia de realimentación

Selecciona un amplificador inversor, un amplificador no inversor o un seguidor de tensión. Elige **Ganancia en lazo cerrado** para calcular la ganancia con dos resistencias o **Resistencia de realimentación** para encontrar el valor que da la ganancia deseada. El esquema identifica la resistencia de entrada Rᵢₙ, la resistencia de referencia Rg y la resistencia de realimentación Rf según el circuito elegido. El seguidor de tensión conecta la salida directamente a la entrada inversora y tiene ganancia unitaria.

La ganancia con signo del amplificador inversor es −Rf/Rᵢₙ. La del no inversor es 1 + Rf/Rg. Por ejemplo, con una resistencia de referencia de 10 kΩ y una de realimentación de 90 kΩ, la ganancia no inversora es de 10 V/V. Con una referencia de 0 V, una entrada de 0,2 V da una salida ideal de 2 V.

## Ajusta la referencia y comprueba la excursión de salida

Los circuitos con resistencias usan Vout = Vref + A × (Vin − Vref), donde A es la ganancia con signo. En el circuito inversor, Vref se conecta a la entrada no inversora. En el circuito no inversor, Rg se conecta a Vref. Ajusta la referencia a 0 V para un circuito referenciado a masa o introduce la tensión de polarización que quieras usar.

Introduce los límites inferior y superior de excursión de salida del dispositivo con la carga que prevés usar. La calculadora muestra la tensión de salida ideal y aplica el límite correspondiente cuando esa tensión queda fuera del intervalo. Por ejemplo, si la salida ideal es de 6 V y el límite superior es de 4,5 V, la salida limitada es de 4,5 V. Consulta en la ficha técnica del dispositivo los límites de excursión de salida para la tensión de alimentación y la carga de tu circuito.

## Qué incluye el modelo ideal

La calculadora usa realimentación resistiva ideal y los límites de salida que indiques. La resistencia de realimentación se calcula de forma exacta a partir de la ganancia deseada antes de redondear el resultado para mostrarlo. Si eliges una resistencia comercial de valor cercano, introdúcela en el modo de ganancia para comprobar el resultado. Comprueba por separado el intervalo de tensión de entrada en modo común, la tensión de offset, el ancho de banda, la velocidad máxima de variación de la salida y la corriente de salida del componente real.

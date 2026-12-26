## Cómo calcular el interés de un préstamo a partir de la cuota

Un vendedor puede indicar una cuota mensual sin mostrar el tipo de interés. Introduce el importe financiado tras la entrada, la parte de cada cuota destinada a capital e intereses y el número de pagos. Para cuatro años, introduce 48 meses.

Por ejemplo, pedir 8.000 y pagar 200 al mes durante 48 meses supone devolver 9.600, incluidos 1.600 de intereses. El tipo mensual estimado es 0,7701 %, el nominal anual 9,2418 % y el efectivo anual 9,6435 %. Dividir los intereses totales entre el préstamo inicial y después entre cuatro da solo un 5 %, porque no tiene en cuenta la reducción del saldo pendiente.

## Cómo funciona la calculadora

La calculadora busca el tipo mensual `r` que iguala el valor actual de todos los pagos al importe prestado. Para una cuota `M` y `n` meses, la ecuación es `P = M × (1 − (1 + r)^(-n)) / r`, donde `P` es el importe del préstamo. Si la suma de los pagos coincide exactamente con el capital, el tipo es cero.

El tipo nominal anual es `12 × r`. El efectivo anual es `(1 + r)^12 − 1` y tiene en cuenta la capitalización mensual. Para el ejemplo anterior, la fórmula de hoja de cálculo en inglés `=RATE(48,-200,8000)` devuelve el tipo mensual.

## ¿Por qué puede indicar otro tipo el prestamista?

La estimación supone un tipo fijo y cuotas mensuales iguales que comienzan un mes después del préstamo. Redondear la cuota al céntimo puede alterar ligeramente el resultado. Una última cuota mayor, un primer pago inmediato o una pausa en los pagos cambia el cálculo. Si los pagos suman menos que el importe prestado, ningún tipo no negativo se ajusta a este calendario.

La tasa anual equivalente (TAE) indicada puede incluir otros costes según la normativa local. Usa la [calculadora para comparar préstamos](../loan-comparison-calculator/) para comparar comisiones iniciales o la [calculadora de amortización](../loan-amortization-calculator/) para ver cómo baja el saldo cada mes.

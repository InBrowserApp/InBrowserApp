## Cómo calcular el valor actual neto

Introduce el importe que pagas hoy como una inversión inicial positiva. Si no hay desembolso inicial, escribe cero. Pega los flujos netos de caja en orden, uno por línea. Cada cobro o pago se produce al final de un periodo y todos los periodos tienen la misma duración. Escribe los costes con signo negativo y reserva una línea con `0` para cada periodo sin flujo de caja. Usa la misma moneda para todos los importes.

La tasa de descuento debe corresponder al periodo. Usa una tasa anual para flujos anuales y una mensual para flujos mensuales. Por ejemplo, si cada línea representa un año, escribe `10` para aplicar un 10 % anual.

## Fórmula y ejemplo del VAN

Divide cada flujo de caja futuro entre `(1 + r)^t`, donde `r` es la tasa de descuento en forma decimal y `t` es el número de periodo. Suma los valores actuales y resta la inversión inicial. El periodo 0 no se descuenta. La calculadora muestra los importes redondeados a dos decimales y usa los valores sin redondear para calcular el total.

Supón que una máquina cuesta 10 000 hoy y genera 3000, 4200 y 6800 durante los tres años siguientes. Con una tasa del 10 %, esos flujos valen hoy 11 307,29. Al restar el precio de compra se obtiene un VAN de **1307,29**. En Excel en inglés, la fórmula equivalente es `=NPV(10%,3000,4200,6800)-10000`. En español, la función se llama VNA. Resta el desembolso inicial fuera de la función.

## Cómo interpretar el resultado

Un VAN positivo indica que, a la tasa elegida, el valor actual de los flujos previstos supera el coste inicial. Un VAN negativo indica que no llega a cubrirlo. Prueba con una tasa más alta o unos cobros previstos más bajos para ver cuánto depende el resultado de tus supuestos.

Para pagos en fechas irregulares, usa la función VNA.NO.PER de Excel (XNPV en inglés). Para estimar cómo crece un saldo con aportaciones periódicas, usa la [calculadora de interés compuesto](/es/tools/compound-interest-calculator/).

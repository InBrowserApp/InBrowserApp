## Calcular la tasa interna de retorno

Introduce la inversión inicial como importe positivo. La calculadora la trata como una salida en el momento cero. Pega los flujos de caja netos posteriores en orden, un importe por línea y en la misma moneda. Usa un signo negativo para un desembolso adicional e introduce `0` para un período sin pago. Eliminar un cero adelanta los pagos posteriores y cambia la rentabilidad.

Cada línea representa el final de un período de igual duración. Los pagos anuales dan una TIR anual y los mensuales una TIR mensual. Para anualizar una tasa mensual usa `(1 + r)^12 − 1`, donde r es la tasa mensual en forma decimal. Para fechas irregulares, usa la función TIR.NO.PER de una hoja de cálculo.

## Fórmula y ejemplo de TIR

La TIR es la tasa de descuento que hace que el valor actual neto sea cero. Para una inversión de 1.000 seguida de cobros anuales de 300, 400 y 528, la TIR anual es **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Los cobros suman 1.228, con una ganancia sin descontar de 228. En Excel, coloca `-1000`, `300`, `400` y `528` en las celdas A1 a A4 y usa `=TIR(A1:A4)`. El resultado puede ser negativo. Invertir 1.000 y recibir solo 900 un año después da −10%.

## ¿Cuándo existe una única TIR?

Esta calculadora acepta un solo cambio de signo, de salidas a entradas, sin contar los ceros. Más cambios pueden dar varias TIR. Por ejemplo, los flujos `-100, 230, -132` tienen dos tasas, 10% y 20%. Usa la [calculadora de VAN](/es/tools/npv-calculator/) para comparar proyectos con una tasa de descuento elegida, especialmente si sus tamaños difieren.

Si solo tienes valores inicial y final sin pagos intermedios, prueba la [calculadora de CAGR](/es/tools/cagr-calculator/).

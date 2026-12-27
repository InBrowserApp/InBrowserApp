## ¿Cuánto stock de seguridad necesitas?

El stock de seguridad es inventario adicional de un artículo por si aumenta la demanda o se retrasa la entrega. Usa las mismas unidades y la misma base temporal para demanda y plazo, por ejemplo días naturales. Incluye los días sin demanda. Las ventas durante una rotura de stock pueden subestimar la demanda real.

## Método de máximo y promedio

Resta la demanda esperada durante el plazo de la cantidad necesaria si la demanda diaria máxima se mantuviera durante el plazo más largo.

`Stock de seguridad = demanda diaria máxima × plazo máximo − demanda diaria promedio × plazo medio`

Ejemplo: una tienda vende 40 unidades diarias en promedio, con un máximo de 60. Las entregas tardan 9 días en promedio y hasta 12 días. La reserva es `60 × 12 − 40 × 9 = 360` unidades. Al sumar 360 unidades de demanda esperada, el punto de pedido es 720. Este método puede sobreestimar la reserva si los máximos rara vez coinciden. No garantiza un nivel de servicio.

## Stock de seguridad por nivel de servicio

Un nivel de servicio por ciclo del 95 % busca que unos 95 de cada 100 ciclos de reposición transcurran sin rotura. La tasa de cumplimiento mide, en cambio, la proporción de unidades suministradas de inmediato. La calculadora usa una aproximación normal unilateral.

`Stock de seguridad = z × √(L × σD² + D² × σL²)`

`D` es la demanda diaria media y `L` el plazo medio en días. Usa la [calculadora de desviación estándar](../standard-deviation-percentile-calculator/) con la demanda diaria para obtener `σD` y con los plazos de entrega para obtener `σL`. Con un plazo fijo de 9 días, desviación estándar diaria de 8 y objetivo del 95 %, la reserva es aproximadamente `1.645 × 8 × √9`, redondeada hacia arriba a 40 unidades.

El modelo supone demandas diarias independientes con medias estables y un plazo independiente de la demanda. Contrasta el resultado con las roturas reales, especialmente para artículos estacionales o de venta infrecuente. Con revisión continua, compara la posición de inventario con el [punto de pedido](../reorder-point-calculator/). Para decidir cuánto pedir, usa la [calculadora EOQ](../eoq-calculator/).

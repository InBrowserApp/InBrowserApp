## Cómo calcular la ganancia de opciones al vencimiento

Elige una call o una put e indica si la compraste o vendiste para abrir una posición. Introduce el precio de ejercicio, la prima por acción y un posible precio de la acción al vencimiento en la misma moneda. Comprueba el tamaño del contrato con tu bróker. Una opción estándar sobre acciones estadounidenses suele cubrir 100 acciones. Usa esta calculadora solo si el número de acciones entregadas coincide con los multiplicadores del precio de ejercicio y de la prima. Excluye los contratos ajustados no estándar.

Por ejemplo, compra una call con precio de ejercicio de 100 y prima de 4 por acción. Con 100 acciones por contrato pagas **400**. Si la acción termina en 110, la call vale 10 por acción. Tras descontar la prima, tu ganancia es de **600**. A 102, la call aún tiene valor, pero pierdes **200**. El precio de equilibrio es **104**.

## Fórmulas de resultado de call y put

Sea `S` el precio de la acción al vencimiento, `K` el precio de ejercicio y `P` la prima por acción. Multiplica el resultado por acción por el número de contratos y las acciones por contrato.

- **Call comprada**: ganancia por acción `max(S − K, 0) − P`. Punto de equilibrio: `K + P`.
- **Put comprada**: ganancia por acción `max(K − S, 0) − P`. Punto de equilibrio: `K − P`. Si la prima supera el precio de ejercicio, ningún precio de acción no negativo alcanza el equilibrio.
- **Posiciones vendidas**: invierten el signo de la ganancia del comprador. El vendedor recibe la prima y asume la obligación de entregar o comprar acciones si se le asigna el ejercicio.

## ¿Qué limita la ganancia o la pérdida?

Un comprador puede perder toda la prima. Una acción puede caer a cero, lo que limita la ganancia del comprador de una put y la pérdida de su vendedor. Una acción no tiene un precio máximo fijo, por lo que la pérdida potencial del vendedor de una call descubierta es ilimitada. El gráfico muestra un intervalo finito de precios.

El cálculo supone una sola posición en opciones mantenida hasta el vencimiento. Excluye financiación, costes de negociación, impuestos y acciones compensatorias. Antes del vencimiento, el tiempo restante y la volatilidad también afectan al precio de la opción. Para una posición separada en acciones, usa la [calculadora de ganancias de acciones](../stock-profit-calculator/). Para expresar una ganancia respecto al importe invertido, prueba la [calculadora de ROI](../roi-calculator/).

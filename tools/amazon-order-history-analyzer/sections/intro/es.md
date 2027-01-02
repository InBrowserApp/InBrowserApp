## ¿Cuánto he gastado en Amazon?

Consulta el importe bruto anual de tus pedidos en la tienda de Amazon. Elige un año para comparar los meses con pedidos. Cambia de moneda para ver cada una por separado. El resumen muestra cuántos pedidos distintos hiciste y el de mayor importe del periodo. Puedes copiarlo sin incluir identificadores de pedido, nombres de productos ni direcciones.

En la sección de privacidad de tu cuenta de Amazon, solicita una copia de tus datos e incluye el historial de pedidos. Cuando esté disponible, descomprime el archivo y elige `Retail.OrderHistory.1.csv` u `Order History.csv`. Abre un solo archivo de pedidos de la tienda cada vez. El navegador lo lee en tu dispositivo sin pedirte la contraseña de Amazon.

## ¿Por qué puede haber más filas que pedidos?

Un pedido puede incluir varios productos. Por ejemplo, dos filas con el mismo `Order ID` e importes de 12,50 y 7,50 USD cuentan como un solo pedido de 20,00 USD. Otro pedido de 5,00 USD eleva el total a **25,00 USD en dos pedidos**. El pedido de mayor importe es de 20,00 USD.

El analizador suma una vez el valor de `Total Owed` o `Total Amount` de cada fila sin multiplicarlo por `Quantity`. Las filas repetidas también se suman, así que usa el archivo original sin añadir copias con datos coincidentes. Para la fecha se toma el día que figura en `Order Date`, sin convertir la zona horaria.

## ¿Qué filas se incluyen?

Usa un archivo UTF-8 separado por comas con encabezados en inglés, un identificador de pedido, una fecha que empiece por `YYYY-MM-DD`, un código de tres letras en `Currency` y un importe por fila mayor o igual que cero. Los importes del CSV deben usar punto decimal, hasta cuatro decimales y ningún separador de miles. El informe cuenta las filas omitidas de todo el archivo.

Se excluyen las filas con `Canceled` o `Cancelled` en `Order Status` o `Shipment Status`. Los demás estados, incluidos los pedidos abiertos, se cuentan si la fila es válida. Si faltan las columnas de estado o están traducidas, pueden incluirse pedidos cancelados. El análisis no cruza los datos con reembolsos separados, archivos de compras digitales ni movimientos bancarios. El resultado puede diferir del importe neto cargado a tu tarjeta.

Revisa filas concretas en el [editor de CSV](../csv-editor/) o agrúpalas por otras columnas con el [generador de tablas dinámicas](../pivot-table-generator/).

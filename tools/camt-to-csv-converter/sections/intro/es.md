## ¿Cómo abro un extracto CAMT.053 en Excel?

Elige el extracto **CAMT.053 XML** de tu banco o prueba el ejemplo. Comprueba cuenta, fechas e importes en la vista previa y descarga el CSV. Impórtalo en Excel como UTF-8 con coma como delimitador. Configura las columnas de cuenta y referencia como **Texto** para conservar los ceros iniciales. Si tu hoja usa coma decimal, elige una configuración regional que interprete el punto decimal al importar los importes.

## ¿Qué transacciones aparecen en el CSV?

Cada apunte bancario (`Ntry`) ocupa una fila. Un abono de EUR 1250.00 aparece como **1250.00** y un cargo de EUR 48.75 como **-48.75**. La moneda tiene su propia columna. Filtra por cuenta, moneda y estado del apunte antes de sumar importes. Se excluyen los saldos inicial y final.

Un pago agrupado puede contener varios detalles de transacciones en un apunte. El conversor conserva el total del banco una sola vez y combina los nombres y detalles de pago disponibles en la misma fila. La fecha contable indica cuándo registró el banco el apunte. La fecha valor se usa para calcular intereses.

## ¿Qué archivos puedo usar?

Usa un extracto bancario ISO 20022 sin comprimir en UTF-8 con un mensaje `BkToCstmrStmt`. Los informes CAMT.052, las notificaciones CAMT.054 y las instrucciones de pago son mensajes distintos. El CSV es un resumen. Conserva el XML para la conciliación y los detalles específicos del banco.

Para otras exportaciones bancarias, prueba [OFX a Excel](../ofx-to-excel/) o [QIF a CSV](../qif-to-csv-converter/).

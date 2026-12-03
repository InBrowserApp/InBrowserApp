## Convierte facturas XRechnung y ZUGFeRD en un solo CSV

Selecciona o arrastra todos los archivos de factura a la vez. La vista previa muestra una fila por cada factura que se pudo leer. Elige **Descargar CSV** para guardar el lote completo, aunque en la vista solo aparezcan las primeras filas. Abre el CSV en UTF-8 con Excel, LibreOffice Calc o Hojas de cálculo de Google. Si Excel coloca todo en una columna, importa el archivo como UTF-8 con la coma como separador. Importa la columna del número de factura como texto para conservar los ceros iniciales.

## ¿Qué archivos puedes usar?

XRechnung utiliza XML en formato UBL o CII. Para ZUGFeRD 2.x y Factur-X, abre el PDF con el XML de factura incrustado o el XML extraído. Si tienes un PDF corriente o escaneado, pide al emisor la factura estructurada. Los archivos omitidos aparecen con su nombre y el motivo. Puedes descargar las facturas que se hayan leído correctamente.

## Consulta los importes y las notas de crédito

El CSV incluye el nombre del archivo de origen, el número y la fecha de factura, el proveedor, el tipo de documento, la moneda, el total neto, el IVA, el total con IVA y el importe pendiente. Cada importe se toma del campo correspondiente de la factura. Los importes ausentes quedan en blanco. El importe pendiente puede diferir del total con IVA por los anticipos o el redondeo. La exportación conserva la moneda y el signo de los importes declarados, también en las notas de crédito. Filtra por moneda antes de sumar importes y usa el tipo de documento para conciliar las notas de crédito.

Los archivos se procesan en tu navegador. Conserva las facturas originales para tus registros. Abre el [Visor de facturas electrónicas](/es/tools/e-invoice-viewer/) para consultar las líneas y los datos de pago de una factura por separado.

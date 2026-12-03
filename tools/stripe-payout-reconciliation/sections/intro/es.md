## Compara las transferencias de Stripe con los abonos bancarios

En Stripe, abre **Conciliación de transferencias** y descarga el CSV **Itemized** de las transferencias automáticas. Incluye el ID y la fecha de transferencia, el ID de transacción de saldo, la categoría del informe, la divisa, el importe bruto, la comisión y el importe neto. Incluye también el token de referencia o el ID de seguimiento de la transferencia si están disponibles. Exporta el extracto de la misma cuenta bancaria para un intervalo de fechas que cubra esas transferencias.

Abre los dos CSV y asigna las columnas bancarias de fecha, importe y divisa si es necesario. Si el archivo no tiene columna de divisa, selecciona la divisa del extracto. Los importes se expresan en unidades principales, como `1234.56` USD, y el importe bancario debe ser positivo para el dinero recibido. Puedes asignar una columna bancaria de referencia o descripción para ayudar a encontrar coincidencias. Ambos archivos permanecen en tu navegador.

Añade los nombres de las columnas en la primera fila del CSV bancario. Usa el punto como separador decimal de los importes al exportar desde Stripe.

## Comprueba coincidencias, comisiones y reembolsos por transferencia

La herramienta agrupa las filas de Stripe por ID de transferencia, suma el neto y muestra las comisiones y los reembolsos en esa divisa. Primero busca un ID de transferencia, un token de referencia o un ID de seguimiento único. Una coincidencia por referencia con diferente importe o divisa permanece en el informe para revisión. Sin referencia, se sugiere una coincidencia cuando hay un único abono del mismo importe y divisa en los tres días anteriores o posteriores a la fecha de transferencia de Stripe.

Si pueden coincidir varios abonos o transferencias, revisa el extracto bancario antes de elegir. La fecha de transferencia de Stripe es una fecha de informe, por lo que el banco puede registrar el abono otro día. Si incluyes otros depósitos en el archivo bancario, pueden aparecer como abonos sin conciliar.

## Exporta las diferencias para su seguimiento

Selecciona **Exportar diferencias** para guardar en un CSV las coincidencias sugeridas, las diferencias de importe o divisa y las filas sin conciliar. Usa el ID de transferencia y el número de fila bancaria para encontrar cada elemento en los archivos originales. Para conocer los campos exportados y los plazos de las transferencias automáticas, consulta el [informe de conciliación de transferencias de Stripe](https://docs.stripe.com/reports/payout-reconciliation).

La diferencia es el abono bancario menos el importe neto de Stripe y solo se calcula si ambos están en la misma moneda.

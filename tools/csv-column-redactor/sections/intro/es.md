## Cómo ocultar columnas de un archivo CSV

Abre un archivo UTF-8 o pega celdas de una hoja de cálculo. La primera fila debe contener nombres de columna únicos. Comprueba que el separador produzca las columnas esperadas antes de elegir qué ocultar. El procesamiento permanece en esta pestaña del navegador.

- **Conservar** mantiene la columna y sus valores.
- **Eliminar** quita toda la columna, incluido su encabezado.
- **Enmascarar** sustituye cada valor no vacío por `***`. Los campos vacíos permanecen vacíos.
- **Sustituir por identificadores** asigna un identificador secuencial a cada valor distinto no vacío dentro de su columna. La coincidencia es exacta y distingue mayúsculas y espacios.

## Compartir una muestra sin nombres de clientes

Supongamos que la primera columna contiene `Mina`, `Leo` y `Mina` en tres pedidos. Sustituye esa columna por identificadores para obtener `ID-1-1`, `ID-1-2` y `ID-1-1`. Elimina la columna de correo y conserva los números de pedido. Quien reciba la tabla puede agrupar el primer y el tercer pedido sin ver el nombre del cliente.

Los identificadores se asignan por separado en cada columna según el orden de aparición. Pueden cambiar si reordenas las filas. No los uses para relacionar clientes entre distintas exportaciones.

## Revisar el resultado antes de compartirlo

Sustituir identificadores es una seudonimización. Las fechas o ubicaciones inusuales, el texto libre o los patrones repetidos aún pueden revelar identidades. Esta herramienta no detecta datos personales automáticamente. Revisa los encabezados, todas las columnas conservadas y el archivo exportado completo. Usa el [ocultador de texto](../text-redactor/) para frases sensibles en notas.

Copia el resultado como texto separado por tabulaciones para una hoja de cálculo o descarga un archivo CSV UTF-8. Al exportar se añade un apóstrofo delante de las posibles fórmulas. Se omiten las líneas de origen completamente vacías. Para corregir celdas individuales, usa el [editor CSV](../csv-editor/).

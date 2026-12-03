## Cómo combinar dos archivos CSV por columna

Abre ambos archivos CSV y elige la columna de coincidencia en cada uno. Los encabezados pueden ser distintos, como `SKU` en una lista de precios y `Product code` en un archivo de inventario. Coloca los encabezados en la primera fila con datos de ambos archivos. Pulsa **Combinar archivos** para unir los registros.

Los valores de las columnas elegidas deben coincidir exactamente. Por ejemplo, `0012` y `12` son claves diferentes. Las claves vacías quedan sin coincidencia. Prueba el ejemplo de precios y existencias para ver un producto con registro de inventario, un producto sin registro de existencias y existencias de un producto que no figura en la lista de precios.

## Conservar las coincidencias y localizar las filas que faltan

La vista **Con coincidencia** muestra las filas combinadas cuando hay una coincidencia. **Solo en el primer archivo** y **Solo en el segundo archivo** muestran los registros que no aparecen en el otro archivo. **Todas las filas** incluye los registros con y sin coincidencia. La descarga incluye todas las filas de la vista seleccionada, aunque la vista previa solo muestre las primeras.

El informe reúne las columnas de coincidencia en una sola columna clave y añade el estado de coincidencia. Conserva las demás columnas de ambos archivos y distingue los encabezados repetidos con nombres diferentes. Si se repite una clave, cada par de registros coincidentes ocupa una fila. Por ejemplo, una fila de precios y dos de existencias para el mismo SKU generan dos filas en el resultado.

## Abrir el CSV en una hoja de cálculo

El archivo descargado es un CSV en UTF-8 que puedes importar en Excel, Hojas de cálculo de Google o LibreOffice. Importa como texto las columnas de identificadores para conservar los ceros iniciales. Los dos archivos se procesan en tu navegador.

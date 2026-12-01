## Convertir filas de CSV en sentencias SQL INSERT

Pega los datos o abre un archivo local CSV o TSV codificado en UTF-8. Elige SQLite o PostgreSQL, indica la tabla de destino y selecciona **Generar SQL**. El convertidor reconoce comas, puntos y coma y tabulaciones. Elige el separador manualmente si la detección automática selecciona otro. Previsualiza las sentencias `INSERT` generadas, cópialas o descarga un archivo `.sql`. La conversión se realiza en tu navegador.

## Ajustar los datos a una tabla existente

Escribe el nombre de la tabla tal y como aparece en la base de datos. Puedes indicar el esquema para identificarla, por ejemplo `public` en PostgreSQL. Si la primera fila del CSV contiene los nombres de las columnas, estos determinan dónde se inserta cada campo. Si el archivo no tiene encabezados, desactiva esa opción y ordena los campos según las columnas de la tabla de destino. Todos los registros de datos deben tener el mismo número de campos.

## Conservar el texto y tratar los campos vacíos

El convertidor escapa y entrecomilla cada campo como texto, incluidos valores como `0012`, nombres como `O'Connor` y textos con saltos de línea. El tipo de las columnas de destino determina cómo almacena esos valores la base de datos. En una columna de texto, `0012` conserva los ceros iniciales. Por defecto, los campos vacíos se convierten en cadenas vacías. Activa **Convertir campos vacíos en NULL** para insertar el valor SQL `NULL` en su lugar.

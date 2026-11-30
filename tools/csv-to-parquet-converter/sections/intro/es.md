## Cómo convertir CSV a Parquet

Suelta un archivo CSV en UTF-8 o selecciona **Elegir archivo CSV**. El conversor detecta delimitadores habituales como la coma, el punto y coma, la tabulación y la barra vertical. Usa el menú de delimitadores si necesitas corregir la detección automática. Mantén activada la opción de encabezado para usar la primera fila como nombres de columna o desactívala si esa fila contiene datos. Prueba el archivo de ejemplo para ver cómo funciona la conversión sin abrir tus propios datos.

Revisa los tipos de columna y los valores de ejemplo. Después, selecciona **Descargar Parquet**. Obtendrás un archivo Apache Parquet con compresión Snappy. Puedes consultarlo con DuckDB o leerlo en Python con pandas y PyArrow. Parquet almacena los datos por columnas, de modo que los motores de análisis pueden leer solo las columnas que requiere cada consulta.

## Tipos de columna y ceros a la izquierda

CSV almacena los valores como texto. El conversor comprueba todas las filas de datos y propone un tipo Parquet para cada columna. Puede ser texto, entero de 64 bits con signo, número de doble precisión, booleano (`true` o `false`) o fecha ISO (`YYYY-MM-DD`). Los campos vacíos y las celdas que faltan se convierten en valores nulos. Puedes cambiar el tipo de una columna a Texto o elegir otro de los tipos disponibles que admita sus valores.

Si una columna contiene cadenas de dígitos con ceros a la izquierda, se propone Texto. Conserva ese tipo para los códigos postales, los códigos de producto y los identificadores de clientes. Así, un valor como `00123` permanece intacto. Como entero se guardaría como `123`. Los números de doble precisión pueden redondear los valores decimales. Usa Texto si necesitas conservar los decimales tal como aparecen en el CSV.

## Procesamiento local y conversión de Parquet a CSV

El archivo se lee y se convierte en segundo plano en tu navegador, sin subir datos. El tamaño máximo depende de la memoria disponible en el navegador. Abre el Visor de Parquet mediante el enlace para comprobar el esquema de salida, explorar filas o exportar el archivo Parquet completo como CSV.

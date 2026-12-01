## Convertir JSON Lines a CSV

Pega tus datos JSON Lines (JSONL o NDJSON) o abre un archivo UTF-8 desde tu dispositivo. Coloca un objeto JSON por línea. Elige un separador, pulsa **Convertir a CSV** y copia o descarga el resultado para usarlo en Excel, Hojas de cálculo de Google u otra herramienta de datos. La conversión se realiza en tu navegador.

## Cómo se convierte cada registro en una fila

Cada objeto se convierte en una fila. Las claves de todos los registros se usan como encabezados de columna en el orden en que aparecen por primera vez. Los campos que aparecen en líneas posteriores también tienen su propia columna. Los campos ausentes y los valores JSON `null` producen celdas vacías. Las líneas en blanco se omiten. Los objetos y arrays anidados se guardan en una sola celda como JSON para que puedas volver a leerlos como datos estructurados.

Un registro con `id` y `status` seguido de otro con `id` y `tags` genera las columnas `id`, `status` y `tags` en ese orden. En la primera fila, la celda de `tags` queda vacía. En la segunda, la de `status` queda vacía y la de `tags` puede contener el array completo `["beta","mobile"]`.

## Abrir el CSV en una hoja de cálculo

Usa una coma para el CSV estándar, un punto y coma si tu programa lo espera al importar o un tabulador para obtener valores separados por tabulaciones. Mantén activada la opción **Evitar fórmulas en celdas de texto** al abrir datos de origen desconocido. Añade un apóstrofo al principio de las celdas de texto y de los encabezados que podrían interpretarse como fórmulas. Desactívala si el sistema de destino necesita el texto original.

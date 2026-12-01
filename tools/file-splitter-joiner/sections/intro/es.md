## Cómo dividir un archivo en partes

Elige un archivo en **Dividir archivo** y establece el tamaño máximo de parte. Un archivo de 250 MiB dividido en partes de 100 MiB produce dos partes de 100 MiB y una de 50 MiB. Descarga las partes por separado o usa **Descargar partes en ZIP** para guardarlas juntas. Extrae el ZIP para obtener las partes separadas y transferirlas.

## Cómo unir partes numeradas

Abre **Unir partes** y selecciona todas las partes de un archivo. La herramienta lee los números de los nombres y las ordena numéricamente. Admite nombres como `backup.bin.part001-of-003` y sufijos numéricos simples como `backup.bin.001`. Cuando el conjunto esté listo, selecciona **Descargar archivo unido** para recuperar `backup.bin`.

## Comprueba que estén todas las partes

Conserva cada nombre generado con su número y total. En un conjunto de tres, `backup.bin.part001-of-003` y `backup.bin.part002-of-003` indican que falta la parte 3. Los nombres de partes simples como `.001` indican su orden. Para unir ese formato, selecciona el conjunto completo, incluida la última parte. La división y la unión operan con bytes sin procesar en tu dispositivo.

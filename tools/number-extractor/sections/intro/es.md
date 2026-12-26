## Cómo extraer números de una cadena de texto

Pega el texto de una hoja de cálculo, una lista de productos o un mensaje. **Grupos de dígitos** muestra cada secuencia de dígitos seguidos, incluso dentro de palabras. Por ejemplo, `A007 B12 A007` devuelve `007`, `12` y `007` en líneas separadas. Activa **Eliminar duplicados** para conservar solo la primera aparición de cada coincidencia exacta. Los códigos `007` y `7` siguen siendo distintos.

## Conservar signos y decimales

Elige **Punto decimal** para `-1,234.50` o **Coma decimal** para `-1.234,50`. El otro signo de puntuación puede separar los millares en grupos de tres cifras. Los espacios separan números. Con punto decimal, `1,234` es un solo número. Si querías dos, escribe `1, 234` o elige la opción de grupos de dígitos.

Se conserva el signo justo antes del número, salvo si lo precede una letra o un dígito. Así, `A-12` da `12` y `3-5` da `3` y `5`. No se interpretan fechas, fracciones ni notación científica. Por ejemplo, `2e3` da `2` y `3`. Para mantener completos los teléfonos, usa el [Extractor de números de teléfono](../phone-number-extractor/).

## Copiar una columna o descargar un archivo de texto

La lista conserva los dígitos, los separadores y el orden original. Antes de pegar, aplica el formato de texto a la columna de destino para preservar los ceros iniciales y los identificadores largos. Para obtener una sola fila, pasa el resultado al [Conversor de listas separadas por comas](../comma-separated-list-converter/). Todo se procesa en el navegador.

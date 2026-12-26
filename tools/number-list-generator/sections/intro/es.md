## Generar números consecutivos para una hoja de cálculo

Introduce inicio, fin y paso. Mantén **Nueva línea** para pegar un número por fila en una columna. Elige **Tabulación** para una fila con varias columnas. La coma añade una coma y un espacio entre elementos para una lista en línea.

Para números de serie, introduce `007` como inicio, `012` como fin y `2` como paso. Añade `INV-` como prefijo y `.txt` como sufijo. La lista contiene `INV-007.txt`, `INV-009.txt` y `INV-011.txt`. Cada nombre es texto. La descarga los guarda en un archivo TXT.

## ¿Por qué a veces falta el último número?

El final es un límite. Solo aparece si un paso llega a él. De 10 a 1 con paso 2 obtienes `10, 8, 6, 4, 2`. Mantén el paso positivo en ambos sentidos. Si los extremos son iguales, se genera un elemento.

## Conservar ceros iniciales al pegar

Los ceros iniciales de cualquiera de los extremos fijan el número mínimo de dígitos. Usa `001` para tres dígitos o `1` para empezar sin relleno. Aplica formato de texto a las celdas de destino antes de pegar para conservar los ceros.

Para numerar líneas existentes, usa [Añadir números de línea](/es/tools/add-line-numbers/). Para valores al azar, usa el [generador de números aleatorios](/es/tools/random-number-generator/).

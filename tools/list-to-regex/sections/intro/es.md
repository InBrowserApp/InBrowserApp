## Convertir una columna de texto en una regex

Pega un valor por línea de una hoja de cálculo, una lista de palabras clave o un informe. El generador trata cada entrada como texto literal. Omite las líneas vacías, elimina los duplicados exactos y conserva las diferencias entre mayúsculas y minúsculas. Desactiva la eliminación de espacios si importan los espacios al principio o al final. La lista permanece en tu navegador.

Úsalo para filtrar un informe por varias páginas de destino, encontrar varios identificadores de productos o agrupar variantes de escritura de una marca. Si tienes una sola fila separada por comas, usa primero el [convertidor de listas](../comma-separated-list-converter/) para poner cada entrada en una línea.

## Cómo funciona el patrón

Prueba el ejemplo con `v1.2`, `C++` y `A|B`. La búsqueda de valores completos genera `^(?:v1\.2|C\+\+|A\|B)$`. Las barras verticales sin escapar separan las alternativas. Las barras invertidas hacen que el punto, los signos más y la barra de `A|B` se interpreten literalmente. El grupo sin captura aplica ambos anclajes a todas las alternativas.

- **Valor completo** usa `^` y `$`. Coincide con `v1.2`, pero no con `v1x2` ni `v1.20`.
- **Contiene** omite ambos anclajes para que una búsqueda encuentre `C++` en `Learn C++ today`.
- **Empieza por** conserva solo `^`. Úsalo para prefijos de ruta como `/shop/`.
- **Termina en** conserva solo `$`. Úsalo para extensiones como `.pdf`.

Las entradas más largas van primero para que una búsqueda de `cat` y `catalog` pueda encontrar todo `catalog`. La longitud del patrón cuenta unidades de código UTF-16, incluidos los escapes y anclajes.

## Dónde pegar el resultado

Copia el patrón en un campo de regex o en el [probador de regex](../regex-tester-replacer/). El resultado no incluye barras alrededor ni indicadores. Para buscar subcadenas, elige una operación de búsqueda en la herramienta de destino. Una herramienta que siempre compara el campo completo sigue exigiendo una coincidencia completa. La distinción entre mayúsculas y minúsculas y el comportamiento multilínea dependen del destino.

Si insertas el patrón en una cadena entre comillas en código fuente, sigue las reglas de escape de ese lenguaje. Por ejemplo, un punto literal es `\.` en un campo de regex y `"\\."` en una cadena JSON. Algunos servicios limitan la longitud del patrón; prueba un lote más pequeño si se rechaza una lista larga.

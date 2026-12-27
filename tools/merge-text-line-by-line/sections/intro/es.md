## Cómo combinar dos columnas línea por línea

Pega una lista en cada columna, en el mismo orden. La primera línea de una lista se une a la primera de la otra, la segunda a la segunda y así sucesivamente. Puedes asociar nombres con correos electrónicos, unir nombres y apellidos o añadir etiquetas a códigos de producto sin una fórmula de hoja de cálculo.

Por ejemplo, pega estos códigos y etiquetas en columnas separadas. Elige **Personalizado** e introduce `-` con un espacio a cada lado del guion.

| Primera columna | Segunda columna | Texto combinado |
| --------------- | --------------- | --------------- |
| A01             | Blue            | A01 - Blue      |
| A02             |                 | A02 -           |
| A03             | Red             | A03 - Red       |

La línea vacía mantiene `Red` asociado con `A03`. El segundo resultado también termina con el separador, incluido el espacio final.

## ¿Qué ocurre si las listas tienen distinta longitud?

La lista más larga determina el número de líneas de salida. Las entradas que faltan quedan vacías y el separador aparece en todas las filas. Un solo salto de línea al final de una columna cierra la última línea. Cada salto adicional añade una fila vacía. Los espacios y los duplicados se conservan.

Elige **Tabulador** para pegar en dos columnas de una hoja de cálculo, **Espacio** para nombres o **Ninguno** para unir fragmentos de código directamente. Usa **Intercambiar columnas** para invertir el orden. Copia el resultado o descarga un archivo de texto UTF-8. Los valores son texto sin formato: revisa los datos no fiables antes de pegarlos en una hoja de cálculo que evalúe fórmulas.

## Cuando el orden de las filas es diferente

Si las listas están ordenadas de forma distinta, puedes [unir archivos CSV por una columna coincidente](../join-csv-files/), como el identificador de producto. Para asociar cada elemento con todas las opciones posibles, usa el [generador de combinaciones de listas](../list-combination-generator/). Para añadir documentos completos uno detrás de otro, [combina archivos de texto](../merge-text-files/).

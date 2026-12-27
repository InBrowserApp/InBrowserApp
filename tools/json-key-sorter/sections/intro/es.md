## Ordenar claves JSON antes de comparar archivos

Pega JSON o abre un archivo UTF-8. Por defecto, las claves se ordenan de forma ascendente. Elige el orden descendente para invertir la comparación en cada objeto. Copia el resultado formateado o descarga un archivo JSON. El procesamiento se realiza en tu navegador.

Por ejemplo, `{"z":2,"a":[{"y":1,"b":0},3]}` se convierte en `{"a":[{"b":0,"y":1},3],"z":2}` con sangría. También se ordena el objeto dentro de la matriz. El número `3` permanece en segunda posición porque el orden de la matriz puede tener significado.

Aplica el mismo orden a ambas versiones de un archivo de configuración antes de usar [Text Diff](../text-diff/). Así resulta más fácil detectar valores modificados. Para cambiar solo el espaciado, usa [JSON Formatter](../json-formatter/).

## ¿Cómo se comparan los nombres de propiedades?

El ordenamiento compara los nombres decodificados por unidades de código UTF-16 y distingue mayúsculas de minúsculas. En orden ascendente, `"10"` va antes de `"2"` y `"Z"` antes de `"a"`. El orden es el mismo en todos los idiomas de la interfaz. Las cadenas conservan sus secuencias de escape y los números como `9007199254740993`, `-0` y `1.20e+3` mantienen su escritura original.

## ¿Por qué se rechazó la entrada?

Los nombres duplicados pueden hacer que un lector JSON descarte un valor. En un mismo objeto, `"a"` y `"\u0061"` nombran la misma clave. Resuelve los duplicados antes de ordenar. Cada objeto de una matriz puede tener su propia clave `"a"`.

Usa JSON estricto con comillas dobles. Si hay comentarios, comas finales o faltan comillas, revisa los cambios propuestos por [JSON Repair](../json-repair/). Los límites son 1 MiB de entrada, 50.000 valores incluidos los contenedores, 64 niveles de anidamiento y 2 MiB de salida formateada. La sangría puede aumentar mucho el tamaño de archivos muy anidados.

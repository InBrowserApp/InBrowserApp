## Cómo comparar dos archivos binarios

Selecciona los dos archivos y pulsa **Comparar archivos**. Puedes usar archivos comprimidos, imágenes de firmware, datos exportados y otros archivos. La herramienta lee por bloques las posiciones correspondientes y cuenta todas las diferencias. Ambos archivos se leen en el navegador y permanecen en tu dispositivo.

## Interpretar desplazamientos y bytes hexadecimales

El desplazamiento empieza en cero al inicio de cada archivo. Por ejemplo, `0x00000010` es el desplazamiento 16, el decimoséptimo byte. Si la misma posición contiene `7F` en el primer archivo y `80` en el segundo, hay una posición de byte diferente. La tabla muestra en orden hasta las primeras 64 diferencias y el total incluye todas las posiciones diferentes.

## Comparar archivos de distinta longitud

Cuando un archivo es más corto, la tabla muestra **Fin del archivo** en las posiciones que no alcanza. Si un archivo de 100 bytes coincide con los primeros 100 bytes de otro de 104 bytes, la primera diferencia está en el desplazamiento 100 y el total es de cuatro diferencias. La comparación usa los mismos desplazamientos, por lo que insertar un byte puede desplazar el resto de un archivo y producir muchas diferencias posteriores.

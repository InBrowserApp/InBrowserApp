## Cómo conservar o eliminar líneas que contienen texto

Pega un registro, una columna de identificadores de pedido o una lista de rutas. Introduce el texto y elige **Conservar** para extraer las líneas coincidentes o **Eliminar** para excluirlas. El original permanece intacto. Copia el resultado o guárdalo como archivo de texto UTF-8.

Por ejemplo, busca `error` en estas tres líneas.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

La búsqueda predeterminada conserva las dos últimas líneas porque `error` también aparece en `errors`. Busca `ERROR` con **Distinguir mayúsculas y minúsculas** activado para conservar solo la línea del tiempo de espera.

## Buscar al principio o al final de una línea

Elige **Eliminar**, **Empieza por** y `#` para eliminar líneas de comentarios. Un espacio antes de `#` impide la coincidencia. Elige **Conservar**, **Termina en** y `.pdf` para conservar rutas PDF. El punto es literal y un espacio después de la extensión importa.

El filtro conserva el orden, los espacios y los duplicados de las líneas seleccionadas. Las líneas vacías cuentan, pero un salto de línea final no añade otra línea. Para eliminar duplicados u ordenar el resultado, usa [Ordenador de líneas de texto](/es/tools/text-line-sorter/).

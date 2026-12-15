## Añade texto antes o después de cada línea

Pega una lista o una columna de una hoja de cálculo. Introduce un **prefijo** para añadir texto al principio de cada línea y un **sufijo** para añadirlo al final. Deja cualquiera de los campos vacío para cambiar solo un lado. Revisa el resultado en directo y cópialo de nuevo en tu editor.

- **Crear enlaces.** Con el prefijo `https://example.com/` y el sufijo `.html`, la línea `news` se convierte en `https://example.com/news.html`.
- **Crear una lista con viñetas.** Introduce un guion seguido de un espacio como prefijo. La línea `Tea` se convierte en `- Tea`.
- **Rodear cada elemento.** Usa comillas dobles en ambos campos para convertir `blue` en `"blue"`. Las comillas que ya estén dentro de un elemento se conservan tal cual.

## ¿Qué ocurre con los espacios y las líneas vacías?

La herramienta conserva la sangría, los espacios finales, las entradas duplicadas y el orden original. Por defecto, las líneas vacías y las que solo contienen espacios en blanco no cambian. Desactiva **Dejar las líneas vacías sin cambios** para añadirles también el prefijo y el sufijo. Un salto de línea final termina la última línea sin añadir otro elemento.

Los campos aceptan texto literal. El signo de dólar o la barra invertida se copian tal como se escriben. Para cambios basados en patrones, usa el [probador y reemplazador de expresiones regulares](/es/tools/regex-tester-replacer/). Para ordenar elementos o eliminar duplicados primero, usa el [ordenador de líneas de texto](/es/tools/text-line-sorter/).

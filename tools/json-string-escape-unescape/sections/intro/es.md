## Cómo escapar texto para JSON

Escribe o pega el contenido en **Texto plano**. En **Cadena JSON** verás el valor completo entre comillas dobles, listo para pegarlo después de una clave como `"message":`. Por ejemplo, `Ana dijo "Hola".` se convierte en `"Ana dijo \"Hola\"."`. Pulsa **Copiar cadena** para copiar exactamente lo que ves. El texto se queda en esta pestaña del navegador y la herramienta no lo guarda.

Una comilla doble se convierte en `\"`, una barra invertida en `\\`, un salto de línea en `\n` y una tabulación en `\t`. La ruta de Windows `C:\notes\plan.txt` se convierte en `"C:\\notes\\plan.txt"`. Al duplicar las barras invertidas, evitas que el primer `\n` de la ruta se interprete como un salto de línea. Las letras y los emojis pueden escribirse directamente en JSON.

## Cómo desescapar una cadena JSON

Pega en **Cadena JSON** un valor de un registro o de una respuesta de API. Puedes incluir las comillas dobles exteriores o pegar solo los caracteres que hay entre ellas. Tanto `"primera\nsegunda"` como `primera\nsegunda` dan como resultado dos líneas. Con **Copiar texto** copias esas líneas sin las comillas exteriores.

La herramienta interpreta un solo nivel de escape cada vez. Por ejemplo, `"primera\\nsegunda"` da una sola línea, `primera\nsegunda`, con una barra invertida seguida de la letra `n`. Si aparece un error, busca una secuencia de escape incompleta, un salto de línea sin escapar o una comilla doble sin escapar. Una secuencia de escape Unicode como `\u00E9` requiere cuatro dígitos hexadecimales.

## Cómo incluir un documento JSON dentro de otro valor JSON

Algunas API esperan una cadena que contenga un documento JSON completo. Pega `{"id":42}` en **Texto plano** para obtener `"{\"id\":42}"`. La herramienta trata el documento como texto y conserva los espacios, los saltos de línea y la forma en que están escritos los números. No valida el documento interno ni le cambia el formato.

Usa el [Formateador JSON](/es/tools/json-formatter/) para validar un objeto o un array completo y aplicarle sangría. Para representar letras mediante puntos de código Unicode como `U+00E9`, usa [Escape / Unescape Unicode](/es/tools/unicode-escape-unescape/).

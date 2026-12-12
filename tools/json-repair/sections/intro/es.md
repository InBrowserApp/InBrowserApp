## Cómo corregir JSON no válido

Pega el texto o abre un archivo UTF-8 y selecciona **Reparar JSON**. Compara el resultado con la entrada. Activa **Mostrar cambios** para ver las adiciones subrayadas y las eliminaciones tachadas. **Copiar JSON** y **Descargar JSON** siempre usan el resultado limpio, incluso cuando la comparación está visible. La reparación se realiza localmente en tu navegador.

## ¿Qué errores de JSON se pueden reparar?

Por ejemplo, `{name: 'Ada', active: True,}` se convierte en `{"name": "Ada", "active": true}`. La herramienta pone comillas a las claves, cambia las comillas simples por dobles, convierte el valor booleano y elimina la última coma. También puede eliminar comentarios y delimitadores de bloques de código Markdown, insertar comas ausentes y cerrar algunas matrices u objetos incompletos.

Si una respuesta de API termina a mitad de una matriz, un corchete de cierre puede hacerla válida de nuevo. Esto no recupera los registros ausentes. Comprueba el último elemento con la fuente antes de importar el resultado. Si aparece un número de línea y columna, revisa ese punto y el valor anterior en el original y vuelve a intentarlo.

## ¿La reparación cambiará mis datos?

El JSON válido se conserva sin cambios. Un número como `9007199254740993` mantiene sus dígitos porque la herramienta devuelve el texto en vez de reconstruirlo a partir de números de JavaScript. Otras aplicaciones pueden redondear identificadores grandes al leer el archivo.

Para una entrada no válida, [jsonrepair](https://github.com/josdejong/jsonrepair) deduce una posible corrección. La herramienta comprueba que el resultado se pueda interpretar como JSON. Una cadena también es JSON válido y una clave repetida puede superar esta comprobación. Revisa los valores y la estructura antes de utilizarlos. Si un sistema requiere campos o tipos concretos, valida el resultado con su JSON Schema.

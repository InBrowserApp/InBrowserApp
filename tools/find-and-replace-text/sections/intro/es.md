## Cómo reemplazar todas las apariciones

Pega el texto original e introduce una palabra, frase o varias líneas en **Buscar**. Escribe el texto nuevo en **Reemplazar por**. El número de coincidencias y el resultado se actualizan mientras escribes. Revisa la vista previa y copia el resultado. El texto original permanece intacto mientras pruebas distintos reemplazos.

- **Actualizar enlaces.** Busca `old.example` y reemplázalo por `new.example` para cambiar el dominio en una lista de URL sin cambiar las rutas. El punto solo coincide con un punto.
- **Eliminar una etiqueta repetida.** Busca `TODO: ` incluido el espacio y deja el reemplazo vacío. Incluye también el salto de línea si quieres eliminar una línea completa y su separador.
- **Insertar un precio.** Reemplaza `[price]` por `$10`. Los corchetes y signos de dólar son caracteres ordinarios. Para insertar un salto de línea, pulsa Intro en el campo.

## ¿Qué coincidencias cambian?

**Distinguir mayúsculas y minúsculas** está activado por defecto. Desactívalo para reemplazar tanto `Blue` como `blue`. Las coincidencias pueden aparecer dentro de palabras más largas, por lo que buscar `blue` también encuentra el comienzo de `blueberry`. La búsqueda avanza de izquierda a derecha sin superposiciones. Reemplazar `aa` por `X` en `aaa` produce `Xa`. La herramienta no vuelve a buscar en el texto insertado.

Para palabras completas, patrones o grupos de captura, usa el [probador y reemplazador de expresiones regulares](/es/tools/regex-tester-replacer/). Para examinar los cambios lado a lado, compara el original y el resultado en [Comparar textos](/es/tools/text-diff/).

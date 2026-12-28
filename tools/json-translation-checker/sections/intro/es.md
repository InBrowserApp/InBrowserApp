## Comparar dos archivos de idioma JSON

Pega el texto original en el campo de origen y el texto traducido en el campo de traducción, o abre dos archivos JSON UTF-8. En pantallas pequeñas, el origen aparece primero. El informe se actualiza al editar. Elige una categoría para filtrar la lista y copia todos los resultados coincidentes, incluidos los que no se ven en pantalla. Ambos archivos permanecen en tu navegador.

## Encontrar claves de traducción ausentes

Si el origen contiene `{"menu":{"save":"Save"}}` y la traducción contiene `{"menu":{}}`, la ruta ausente es `$["menu"]["save"]`. Una clave llamada `menu.save` aparece como `$["menu.save"]`. Se distinguen mayúsculas y minúsculas. Los índices de los arrays empiezan en cero. Si falta un grupo entero, el informe lo incluye una sola vez.

Una clave adicional solo aparece en la traducción. Una traducción vacía es una cadena vacía o formada solo por espacios cuando el origen contiene texto. Sustituir una cadena por un número, objeto, array o `null` cambia su tipo. Las claves duplicadas en un mismo objeto deben corregirse antes de comparar.

## Comprobar los marcadores de posición en mensajes traducidos

Al cambiar `Hello, {{name}}!` por `Bonjour, {{nom}} !`, también cambia la variable que busca la aplicación. El comprobador compara marcadores sencillos como `{{name}}`, `{count}` y `{0}`. Pueden cambiar de posición, pero deben coincidir sus nombres, el estilo de llaves y el número de apariciones.

Se ignoran los cambios normales de redacción. Revisa por separado la gramática, las reglas de plural y los mensajes ICU complejos. Para comparar todos los valores, usa [JSON Diff Path](/es/tools/json-diff-path/). Para archivos de traducción bilingües, usa el [comprobador de traducciones XLIFF / PO](/es/tools/xliff-po-translation-checker/).

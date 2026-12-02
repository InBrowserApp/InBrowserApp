## Dibujar el árbol de dependencias de una oración

Parte del ejemplo o escribe una oración con espacios entre los tokens, incluidos los signos de puntuación. Pulsa **Usar tokens** para empezar a anotar. Cada fila corresponde a un token. Cada flecha va del núcleo a su dependiente y lleva la etiqueta de la relación. El árbol se actualiza al editar las filas.

## Elegir un núcleo y una relación de dependencia

En el ejemplo `She reads books .`, `reads` es la raíz. Elige `reads` como núcleo de `She` y escribe `nsubj` para indicar la relación de sujeto. Elige `reads` como núcleo de `books` y escribe `obj` para indicar la relación de objeto. Usa `punct` para los signos de puntuación. Un árbol básico completo tiene una sola raíz y, siguiendo los núcleos, se llega a ella desde cualquier otro token.

## Reutilizar un árbol de dependencias en CoNLL-U o SVG

Pulsa **Importar CoNLL-U** para pegar una oración anotada. El editor actualiza las columnas `HEAD` y `DEPREL` de las filas de palabras y conserva los demás campos y los comentarios al descargar el archivo. Pulsa **Descargar CoNLL-U** para reutilizar la anotación completa o **Descargar SVG** para añadir el diagrama a una ficha, una diapositiva o un documento. Consulta la [guía del formato de Universal Dependencies](https://universaldependencies.org/format.html) para conocer las diez columnas y qué indica cada una.

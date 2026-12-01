## Calcula y compara la especificidad de selectores CSS

Pega un selector o una lista separada por comas y compara sus pesos. Prueba con `#app .link, nav a:hover`. Al comparar varios selectores, se destaca el de mayor especificidad. Si hay un empate en el valor más alto, se destacan todos los selectores empatados.

## Interpreta los tres componentes de la especificidad

El primer número cuenta los selectores de ID, el segundo cuenta las clases, los atributos y las pseudoclases, y el tercero cuenta los selectores de tipo y los pseudoelementos. Compara los números de izquierda a derecha. Por ejemplo, `(1, 0, 0)` tiene prioridad sobre `(0, 10, 0)` porque el primer número es mayor. El selector universal `*` y los combinadores aportan cero.

## Ten en cuenta las pseudoclases funcionales

`:where()` aporta cero, incluidos todos sus argumentos. `:is()`, `:not()` y `:has()` toman la especificidad más alta de su lista de argumentos. `:nth-child()` y `:nth-last-child()` cuentan la propia pseudoclase y añaden la mayor especificidad de la lista `of`, si la hay. En un selector anidado como `& .link`, sustituye `&` por la lista de selectores padre dentro de `:is()`. Por ejemplo, usa `:is(#app, .panel) .link` para una regla anidada dentro de `#app, .panel`.

## Entiende la especificidad dentro de la cascada

La especificidad compara selectores que coinciden con el mismo elemento cuando sus declaraciones comparten origen, importancia y capa de cascada. La proximidad al ámbito y el orden de aparición en el código pueden resolver empates. Usa las herramientas de desarrollo del navegador para ver la cascada completa de un elemento, incluidos sus estilos en línea.

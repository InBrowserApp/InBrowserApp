## Genera una tabla de verdad a partir de una fórmula

Introduce una expresión con letras individuales de A a Z. Las mayúsculas y minúsculas representan la misma variable. El generador enumera todas las combinaciones con columnas en orden alfabético, `0` para falso y `1` para verdadero. Con n variables distintas hay 2ⁿ filas; tres variables dan ocho filas.

Por ejemplo, `P → Q` solo es falsa cuando P es verdadera y Q es falsa. Carga el ejemplo `(P → Q) ↔ (¬P ∨ Q)`. Ambos lados coinciden en cada fila, por lo que el resultado siempre es verdadero. Muestra las columnas intermedias para compararlos. Copia las columnas visibles como texto separado por tabulaciones para pegarlo en una hoja de cálculo.

## Operadores lógicos y orden de evaluación

Usa los botones o escribe los siguientes atajos, de mayor a menor precedencia.

- **Negación** — `¬`, `!`, `~` o `NOT` invierte el valor de verdad.
- **Conjunción** — `∧`, `&`, `&&` o `AND` exige que ambas entradas sean verdaderas.
- **Disyunción exclusiva** — `⊕`, `^` o `XOR` es verdadera cuando las entradas difieren.
- **Disyunción** — `∨`, `|`, `||` o `OR` exige al menos una entrada verdadera.
- **Implicación** — `→`, `->` o `=>` solo es falsa con premisa verdadera y conclusión falsa.
- **Equivalencia** — `↔`, `<->`, `<=>` o `IFF` es verdadera cuando ambos valores coinciden.

Los paréntesis modifican el orden. La implicación se agrupa por la derecha: `P → Q → R` significa `P → (Q → R)`. Separa los operadores escritos de las letras con espacios. Escribe `A AND B` en vez de `AB`.

## Cómo interpretar el resultado

Una **tautología** como `P ∨ ¬P` siempre es verdadera. Una **contradicción** como `P ∧ ¬P` siempre es falsa. Una **contingencia** como `P ⊕ Q` tiene filas verdaderas y falsas.

Si ya tienes valores de salida y buscas una expresión más simple, usa el [solucionador de mapas de Karnaugh](/es/tools/karnaugh-map-solver/). Para probar un circuito con puertas e interruptores, usa el [simulador de circuitos lógicos](/es/tools/logic-circuit-simulator/).

## Gere um tamanho fluido em CSS

Insira duas larguras de viewport e o tamanho desejado para cada uma. Por exemplo, defina um título de `16px` para um viewport de `320px` e de `32px` para `1280px`. Copie a expressão `clamp()` gerada para uma propriedade que aceite um comprimento, como `font-size`, `padding` ou `gap`.

## Como a expressão clamp() funciona

O CSS usa um mínimo, um valor preferencial e um máximo. O valor preferencial combina uma parte fixa com uma parte em `vw` para interpolar os tamanhos entre os dois pontos. Fora desse intervalo, vale o tamanho do ponto mais próximo. Se quiser que o tamanho diminua à medida que o viewport aumenta, defina um tamanho final menor. Na expressão CSS, o menor dos dois tamanhos continua sendo o primeiro argumento.

## Escolha entre px e rem

Use `px` para expressar os dois limites em pixels. Escolha `rem` para definir limites relativos ao tamanho da fonte no elemento raiz do site e informe o tamanho usado no seu layout. Se a fonte no elemento raiz mede `16px`, `24px` equivale a `1.5rem`. Se o tamanho da fonte no elemento raiz mudar, os valores efetivos e os limites de largura de uma expressão em rem também podem mudar.

## Confira o resultado em várias larguras

Mova o controle deslizante da prévia ou digite uma largura para ver o tamanho calculado em pixels. Compare os dois pontos e uma largura intermediária. A prévia usa o tamanho de fonte no elemento raiz que você definiu. Se a expressão for usada em texto, teste-a na página em diferentes larguras e níveis de zoom.

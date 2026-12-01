## Converta entre px, rem e em

Edite qualquer um dos três campos para converter os outros dois. Ajuste os tamanhos de fonte de referência de acordo com a folha de estilo em que você está trabalhando. O último valor editado permanece fixo ao mudar uma referência. Use o botão de cópia ao lado do resultado para obter um comprimento CSS como `1.5rem`.

## Use o tamanho da fonte no elemento raiz para rem

Na maioria das declarações CSS, `rem` é relativo ao tamanho da fonte no elemento raiz, normalmente `html`. Com uma fonte de `16px` no elemento raiz, `1rem` equivale a `16px` e `24px` equivale a `1.5rem`. Informe no campo correspondente o tamanho calculado para o elemento raiz da sua página.

## Escolha o tamanho de fonte adequado para em

Ao definir `font-size` em `em`, use o tamanho de fonte herdado como referência. Para propriedades como `padding` ou `margin`, use o tamanho de fonte calculado para o próprio elemento. Com uma referência de `20px`, `1.2em` equivale a `24px`. As referências para em e rem podem ser diferentes no mesmo layout.

## Confira a fórmula de conversão

Para converter de pixels, divida pelo tamanho de referência correspondente. Para voltar a pixels, multiplique por esse tamanho. Por exemplo, um comprimento de `24px` equivale a `1.5rem` com uma fonte de `16px` no elemento raiz e a `1.2em` com uma referência de `20px`. Aqui, `px` representa um pixel CSS. Você pode usar comprimentos fracionários, positivos ou negativos quando a propriedade CSS aceitar esses valores.

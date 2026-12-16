## Como gerar uma transformação CSS

Mova um controle deslizante ou use as setas para pequenas alterações. Escolha um pivô na grade de nove pontos e copie as declarações para uma regra CSS. A prévia reduz o zoom quando necessário para manter visíveis as caixas original e transformada. Esse zoom é separado da escala no CSS.

Por exemplo, estas declarações movem um cartão 24 pixels para a direita e o giram 15 graus ao redor do canto superior esquerdo.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Por que a ordem das transformações importa?

O gerador escreve as funções em uma ordem fixa e omite as que não têm efeito. Para acompanhar um ponto do elemento, comece pela direita com `scale()`, `skewY()`, `skewX()`, `rotate()` e depois `translate()`. Colocar a translação por último nesse cálculo mantém os movimentos horizontal e vertical alinhados aos eixos da página. Trocar a ordem de rotação e translação pode mudar a posição final.

## Como funciona a origem da transformação?

O valor padrão de `transform-origin` é `50% 50%` para uma caixa HTML. A primeira porcentagem é medida a partir da borda esquerda e a segunda do topo. Escolha um canto para girar o elemento como um painel com dobradiça. Alterar a origem não tem efeito visível apenas na translação.

Uma transformação muda como o elemento é desenhado. Os elementos ao redor continuam usando seu espaço original no layout. Para suavizar a mudança entre dois estados, experimente o [gerador CSS de curva Bézier cúbica](/pt/tools/css-cubic-bezier-generator/).

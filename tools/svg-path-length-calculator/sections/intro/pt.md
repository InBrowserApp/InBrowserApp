## Como medir um caminho SVG

Copie o texto dentro do atributo `d` de um único elemento `<path>`. Cole sem as aspas ao redor. O navegador estima o comprimento total em unidades locais de usuário SVG com `getTotalLength()`. A prévia é ajustada sem mudar as medidas. A caixa delimitadora mostra os limites geométricos antes de espessura do traço, marcadores e transformações.

Experimente `M0 0 H3 V4 Z`. Os dois primeiros lados medem 3 e 4 unidades. O comando de fechamento `Z` adiciona uma diagonal de 5 unidades e o perímetro chega a 12. Sem `Z`, o comprimento cai para 7.

## Encontrar um ponto em uma curva

Mova o controle para colocar um marcador em uma porcentagem da distância total. A 50% do triângulo fechado, o marcador está a 6 unidades do início em `(3, 3)`. Em uma curva de Bézier, metade da distância pode diferir do ponto no parâmetro 0,5. O navegador usa `getPointAtLength()`. Um novo comando de movimento inicia um subcaminho separado. O intervalo não adiciona comprimento, então o marcador pode saltar.

## Usar o comprimento para animar um traço

Para um caminho contínuo, defina `stroke-dasharray` e `stroke-dashoffset` com o comprimento copiado e anime o deslocamento até zero com [quadros-chave CSS](/pt/tools/css-animation-generator/). Use valores sem unidade. Se o elemento definir `pathLength`, use essa escala para os traços. Cada subcaminho reinicia o padrão.

O mesmo caminho pode parecer maior ou menor conforme viewBox, tamanho CSS e transformações. Uma unidade de usuário não precisa equivaler a um pixel da tela. Confira a arte completa no [visualizador SVG](/pt/tools/svg-viewer/). Curvas e arcos podem produzir estimativas ligeiramente diferentes entre navegadores.

## Como misturar duas cores

Escolha duas cores ou cole os códigos HEX. Tanto `#09F` quanto `0099FF` representam o mesmo azul. Mova o controle deslizante para ajustar a porcentagem da segunda cor ou selecione uma amostra para testar uma proporção predefinida. Com 0%, você obtém a primeira cor. Com 100%, obtém a segunda.

Para clarear o fundo de um botão, misture uma cor da sua marca com branco. Para escurecer, experimente o preto. Confira o contraste com o texto antes de usar o resultado.

## Por que o método de mistura muda o resultado?

Em **sRGB**, a mistura usa a média ponderada dos valores codificados dos canais vermelho, verde e azul. A mistura de `#FF0000` e `#0000FF` em partes iguais resulta em `#800080` após o arredondamento. É uma forma prática de encontrar o ponto médio entre dois códigos RGB.

Em **sRGB linear**, cada canal é convertido em intensidade de luz antes da mistura e o resultado é codificado novamente. Em partes iguais, preto e branco produzem `#BCBCBC` em sRGB linear e `#808080` em sRGB. A diferença fica mais evidente quando as cores de origem são muito diferentes.

## Qual valor devo copiar?

Os códigos HEX e RGB representam a mesma cor sólida, com os valores arredondados para 8 bits por canal. Copie a expressão CSS para poder ajustar o método e as proporções depois. Por exemplo, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` combina três partes de vermelho com uma de azul. O CSS pode manter os valores fracionários dos canais até a renderização.

A ferramenta mistura cores opacas na tela. Ao misturar tintas, os pigmentos e a iluminação influenciam o resultado. Por isso, as mesmas proporções podem produzir uma cor diferente no papel.

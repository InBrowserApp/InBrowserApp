## Como adicionar uma sombra ao texto

Escolha uma sombra suave, brilho ou efeito empilhado. Digite um título e ajuste as cores do texto e do fundo para combinar com a página. A pré-visualização usa essas cores, mas **Copiar CSS** copia apenas a declaração `text-shadow`. Cole-a na regra CSS do título.

Por exemplo, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` coloca uma sombra preta 3 pixels abaixo das letras, com raio de desfoque de 6 pixels e opacidade de 30%. O primeiro deslocamento move a sombra para a direita e o segundo para baixo. Valores negativos movem-na para a esquerda ou para cima. Um raio de desfoque igual a zero cria uma borda nítida.

## Sobrepor sombras para criar brilho ou uma borda sólida

Adicione até quatro camadas e selecione uma para editá-la. A primeira sombra da lista separada por vírgulas aparece à frente das outras, atrás do texto. Mova uma camada para a frente para aproximá-la das letras na ordem de desenho.

Para criar brilho, defina ambos os deslocamentos como zero e combine uma sombra estreita e brilhante com outra mais ampla e suave. Para um efeito empilhado, use desfoque zero e aumente ambos os deslocamentos em cada camada seguinte. Verifique se as letras continuam legíveis no tamanho desejado.

## Sombra de texto ou de caixa?

A propriedade `text-shadow` acompanha as letras e não tem raio de expansão nem opção de sombra interna. Para sombrear o painel retangular atrás do texto, use o [Gerador de sombra de caixa CSS](/pt/tools/css-box-shadow-generator/).

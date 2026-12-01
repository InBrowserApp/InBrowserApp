## Crie um layout com CSS Grid

Comece com um modelo de página, uma grade de cartões ou uma grade vazia. Defina o número de colunas e linhas e ajuste o espaçamento entre elas. Em **Tamanhos das faixas**, defina a largura de cada coluna ou a altura de cada linha. Por exemplo, uma barra lateral de `12rem` ao lado de uma coluna de conteúdo de `1fr` deixa o espaço restante para o conteúdo.

## Posicione os elementos em áreas nomeadas

Selecione uma célula vazia e depois o canto oposto do retângulo. Selecione a mesma célula duas vezes para criar uma área de uma única célula. Selecione uma área existente para renomeá-la ou removê-la. O CSS gerado usa `grid-template-areas` no contêiner e `grid-area` em cada elemento. As células de cada área precisam formar um retângulo. Reserve células livres para cada nova área.

## Copie o CSS e o HTML para o projeto

Copie o CSS para a folha de estilo e o HTML para a página ou o componente. Os nomes de classe gerados associam os elementos às áreas correspondentes. Substitua o texto de exemplo pelo seu conteúdo. Use unidades como `fr`, `rem` e `%`, ou um tamanho de faixa como `minmax(8rem, 1fr)`, para que o layout se adapte ao contêiner.

## Entenda as faixas e os espaçamentos

Uma faixa é o espaço ocupado por uma linha ou coluna. Uma faixa em `fr` ocupa uma parte do espaço restante, enquanto `auto` pode ajustar seu tamanho ao conteúdo. O espaçamento separa as faixas vizinhas. Para deixar espaço ao redor de toda a grade, use uma margem interna no contêiner.

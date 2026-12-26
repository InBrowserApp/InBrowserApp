## Como adicionar um contorno branco a um PNG

Largue um PNG ou WebP estático com fundo transparente. Aparece um contorno branco à volta da silhueta recortada. Ajuste a espessura de 1 a 64 píxeis e escolha uma cor ou introduza um código hexadecimal de seis dígitos. Transfira o resultado em PNG. O padrão de quadrados indica transparência e não é guardado.

Experimente branco num logótipo para uma página escura ou um contorno escuro para destacar um produto claro de um fundo pálido. A pré-visualização adapta-se ao ecrã. A imagem transferida mantém os píxeis no tamanho original.

## Porque aumenta o tamanho da área de trabalho?

A ferramenta acrescenta espaço igual à espessura do contorno em cada lado, para que uma forma que toque na extremidade também tenha espaço. Uma imagem de 600 × 400 px com um contorno de 12 px passa a **624 × 424 px**. As margens transparentes existentes mantêm-se. Use primeiro [Recortar margens transparentes](../transparent-image-trimmer/) para remover espaço em excesso.

## O que acontece aos buracos e às extremidades suaves?

Os píxeis com pelo menos 50% de opacidade definem a forma. Uma camada de cor sólida estende-se a partir dessa forma em todas as direções, com cantos arredondados e uma extremidade exterior suavizada. A imagem original fica por cima, pelo que a cor do contorno pode aparecer através das zonas translúcidas. Espaços e buracos estreitos podem fechar-se quando a espessura aumenta. Use uma linha mais fina para manter letras e pequenos detalhes separados.

Um fundo branco continua a ser um fundo. Para uma fotografia sem transparência, comece pelo [removedor de fundo](../image-background-remover/). Para uma moldura retangular à volta de toda a imagem, use [Adicionar borda à imagem](../add-border-to-image/).

A ferramenta funciona no navegador com imagens estáticas até 6 megapíxeis e 6000 píxeis por lado. O resultado é um PNG rasterizado para uso digital ou impressão. Não inclui um traçado de corte vetorial.

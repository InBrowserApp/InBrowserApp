## Como verificar um sudoku sem ver a solução

Selecione uma casa e use o painel numérico na tela ou o teclado para inserir um número. Use as setas para se mover e Backspace ou Delete para apagar. Escolha **Verificar sudoku** para saber se há uma única solução. A grade permanece como você a preencheu.

Para receber só uma dica, selecione uma casa vazia e escolha **Revelar uma casa**. Se a casa selecionada já estiver preenchida, a ferramenta usa a próxima casa vazia. Escolha **Resolver sudoku** para ver a solução completa. Em ambos os casos, você pode voltar às pistas originais.

## Como colar um sudoku em formato de texto

Use uma linha de 81 caracteres ou nove linhas de nove caracteres. Comece no canto superior esquerdo e leia cada linha da esquerda para a direita. Represente cada casa vazia com `0` ou `.`. Espaços e quebras de linha são ignorados. Por exemplo, `53..7....` e `530070000` representam a mesma primeira linha.

Ao carregar a grade, você substitui o sudoku atual. É possível copiar a solução completa em nove linhas de dígitos.

## Como interpretar os resultados

No sudoku clássico, cada número de 1 a 9 deve aparecer uma única vez em cada linha, coluna e bloco 3×3. Um número repetido indica um conflito direto. Mesmo sem repetições visíveis, uma grade pode não ter solução. Se houver uma contradição, confira os números no original.

Quando a solução é única, cada casa vazia só admite um número que permita completar a grade corretamente. Se houver várias soluções, a ferramenta mantém a grade intacta. Confira se faltou alguma pista ao copiar o sudoku.

A busca testa várias posições e para ao encontrar uma segunda solução. Um limite de busca evita que grades difíceis travem a página. Se esse limite for atingido, o resultado fica indefinido. A ferramenta funciona no navegador e segue apenas as regras clássicas, sem restrições nas diagonais nem somas obrigatórias nas gaiolas do Killer Sudoku.

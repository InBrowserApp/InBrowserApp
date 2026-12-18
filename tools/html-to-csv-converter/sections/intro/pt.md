## Extraia uma tabela de uma página da web

Copie a tabela no navegador e cole na caixa de código. Se a área de transferência incluir HTML, o conversor usará essa marcação. Se aparecer apenas texto simples, copie o elemento `<table>` do código-fonte da página ou abra um arquivo HTML UTF-8 salvo. Um endereço da web sozinho não carrega a página.

Se houver mais de uma tabela, escolha uma. A prévia mostra até 10 linhas. Copie ou baixe para obter a tabela selecionada inteira, incluindo os cabeçalhos. O download inclui uma marca de ordem de bytes UTF-8 para ajudar as planilhas a reconhecer texto em outros idiomas.

## Como as células viram campos CSV

Cada `<tr>` se torna uma linha. Uma célula contendo `Chá, verde` seguida de uma quantidade `2` se torna `"Chá, verde","2"`. Aspas duplas dentro de um valor são duplicadas. Quebras de linha de `<br>` permanecem dentro do campo entre aspas. Use o [editor de CSV](/pt/tools/csv-editor/) para revisar ou alterar valores individuais.

Uma célula mesclada mantém seu texto na posição superior esquerda. As outras posições cobertas por `rowspan` ou `colspan` ficam vazias. Linhas curtas são completadas com campos vazios. Tabelas aninhadas são listadas separadamente e seu texto é excluído da tabela principal.

## O que é exportado?

O conversor lê a estrutura HTML localmente. Ele não executa scripts, busca imagens nem aplica CSS. Elementos com o atributo `hidden` são ignorados. Links contribuem com seu texto. Cores, fórmulas e controles interativos não são reproduzidos.

Valores que parecem fórmulas de planilha recebem um apóstrofo inicial. Verifique dados não confiáveis antes de abri-los e importe identificadores como texto para preservar zeros à esquerda. Para a conversão inversa, use [CSV para tabela HTML](/pt/tools/csv-to-html-table-converter/).

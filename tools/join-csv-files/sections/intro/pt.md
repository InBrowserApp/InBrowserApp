## Como combinar dois arquivos CSV por coluna

Abra os dois arquivos CSV e escolha a coluna de correspondência em cada um. Os cabeçalhos podem ser diferentes, como `SKU` em uma lista de preços e `Product code` em um arquivo de estoque. Coloque os cabeçalhos na primeira linha preenchida dos dois arquivos. Clique em **Combinar arquivos** para reunir os registros.

Os valores das colunas selecionadas precisam ser idênticos. Por exemplo, `0012` e `12` são chaves diferentes. Chaves em branco ficam sem correspondência. Teste o exemplo de preços e estoque para ver um produto com registro no estoque, um produto sem registro no estoque e o estoque de um produto ausente na lista de preços.

## Encontrar correspondências e linhas que faltam

A visualização **Com correspondência** mostra as linhas que foram combinadas. **Somente no primeiro arquivo** e **Somente no segundo arquivo** mostram os registros que não têm correspondência no outro arquivo. **Todas as linhas** inclui tanto registros com correspondência quanto registros sem correspondência. A exportação inclui todas as linhas da visualização selecionada, mesmo quando a prévia mostra apenas as primeiras.

O relatório reúne as colunas de correspondência em uma única coluna-chave e adiciona o status da correspondência. Ele mantém as demais colunas dos dois arquivos e dá nomes distintos aos cabeçalhos repetidos. Se uma chave se repetir, cada par correspondente vira uma linha. Por exemplo, uma linha de preço e duas linhas de estoque do mesmo SKU geram duas linhas combinadas.

## Abrir o CSV em uma planilha

O arquivo baixado é um CSV em UTF-8 que você pode importar no Excel, no Google Planilhas ou no LibreOffice. Importe as colunas de identificadores como texto para preservar zeros à esquerda. Os dois arquivos são processados no navegador.

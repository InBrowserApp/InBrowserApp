## Como combinar arquivos Excel em uma pasta de trabalho

Escolha ou solte pelo menos dois arquivos XLSX. Use as setas para ordenar as pastas, confira a lista de novas abas e baixe `merged.xlsx`. Cada pasta contribui com suas planilhas visíveis na ordem original. Seus arquivos permanecem no navegador.

Por exemplo, se janeiro e fevereiro tiverem uma planilha chamada `Sales`, a nova pasta conterá `Sales` e `Sales (2)`. Nomes duplicados são comparados sem diferenciar maiúsculas de minúsculas. Nomes longos são encurtados quando necessário para respeitar o limite de 31 caracteres do Excel.

## O que acontece com fórmulas e dados ocultos?

A pasta mantém valores das células e formatos numéricos. Fórmulas viram seus últimos resultados salvos. Um resultado pode estar desatualizado ou vazio se nunca tiver sido salvo. Recalcule e salve cada origem no Excel antes de unir. Gráficos, comentários, hiperlinks e estilos visuais são removidos.

Planilhas ocultas são ignoradas. **Linhas e colunas ocultas em planilhas visíveis são incluídas.** Resultados salvos de fórmulas também podem revelar dados de uma planilha oculta. Confira o download antes de compartilhar.

## Quais pastas posso unir?

Use arquivos XLSX comuns e sem criptografia. Para arquivos antigos, use o [conversor de XLS para XLSX](/pt/tools/xls-to-xlsx-converter/). Todas as pastas devem usar o mesmo sistema de datas. Misturar os sistemas 1900 e 1904 pode deslocar datas em 1.462 dias.

Esta ferramenta mantém as planilhas separadas. Para empilhar linhas sob um único cabeçalho, exporte as planilhas como CSV e use [unir arquivos CSV](/pt/tools/merge-csv-files/). Para salvar abas como pastas separadas, use o [divisor de pastas Excel](/pt/tools/excel-workbook-splitter/).

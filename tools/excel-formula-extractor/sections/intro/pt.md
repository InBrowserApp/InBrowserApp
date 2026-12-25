## Encontre fórmulas em uma pasta de trabalho Excel

Escolha um arquivo XLSX ou XLSM para listar fórmulas de células, inclusive em planilhas ocultas. Restrinja a lista a uma planilha ou pesquise texto como `SUM(`, `#REF!` ou um endereço de célula. A busca encontra partes da fórmula ou do endereço. Ela não rastreia dependências.

Por exemplo, se um orçamento mostra `1500` em `B4`, você pode verificar se contém `=SUM(B2:B3)`. Um total digitado manualmente não aparece na lista. Use o [visualizador de planilhas](../xlsx-viewer/) para examinar células próximas ou [Comparar pastas de trabalho Excel](../compare-excel-workbooks/) para verificar mudanças entre versões.

## Copie uma fórmula ou exporte os resultados

Copie uma fórmula com seu `=` inicial. Colá-la em uma planilha pode executá-la, então confira antes. O CSV inclui todas as correspondências, inclusive as abaixo da lista visível. Ele adiciona um apóstrofo no início do texto da fórmula para que você possa examiná-lo como texto.

## Como ler os resultados salvos

A pasta de trabalho permanece no navegador. A ferramenta não executa macros nem recalcula fórmulas. Resultados salvos podem estar ausentes ou desatualizados. Para atualizá-los, recalcule e salve a pasta de trabalho no Excel.

As fórmulas usam nomes de funções e separadores do arquivo, que podem diferir das configurações do Excel. Fórmulas compartilhadas são reconstruídas; confira textos entre aspas como `"Q1"` que parecem endereços de célula. Fórmulas matriciais podem aparecer apenas na célula inicial. A lista exclui nomes definidos e regras de formatação condicional.

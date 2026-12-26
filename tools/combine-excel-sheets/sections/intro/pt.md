## Como combinar planilhas do Excel

Abra um arquivo XLSX e escolha as planilhas que deseja combinar. Verifique a contagem de linhas e o primeiro registro de cada planilha selecionada. Ative os nomes das planilhas de origem se precisar de identificar a origem de cada linha e baixe o arquivo combinado.

As linhas seguem a ordem original das planilhas. Os registros duplicados são mantidos. Para combinar primeiro arquivos separados, use [Combinar arquivos Excel](../merge-excel-files/). Para dividir uma pasta de trabalho em arquivos individuais, use [Dividir pasta de trabalho do Excel](../excel-workbook-splitter/).

## O que acontece se as colunas forem diferentes?

A primeira linha não vazia de cada planilha fornece os cabeçalhos. Se janeiro tiver `ID, Item, Units` e fevereiro tiver `Item, ID, Region`, o resultado terá `ID, Item, Units, Region`. Os IDs de fevereiro ficam alinhados com os de janeiro e os campos em falta ficam vazios. A coluna opcional `source_sheet` identifica a planilha original. Um sufixo evita conflitos de nomes.

Use uma tabela por planilha com cabeçalhos de texto únicos. Os espaços iniciais e finais são ignorados, mas `SKU` e `sku` são colunas diferentes. Remova as linhas de título, desfaça as mesclagens de células e dê nome às colunas sem cabeçalho. As linhas vazias são ignoradas. Desselecione planilhas de resumo para evitar incluir totais como registros.

## O que o arquivo baixado contém?

O novo XLSX contém valores e formatos de número. As fórmulas são substituídas pelos últimos resultados salvos. Se faltarem resultados ou estiverem desatualizados, recalcule e salve primeiro o arquivo no Excel. Gráficos, estilos, comentários e links são omitidos.

As planilhas ocultas são excluídas. **As linhas e colunas ocultas nas planilhas selecionadas ficam visíveis.** Verifique o resultado antes de compartilhar. O arquivo é processado localmente no navegador.

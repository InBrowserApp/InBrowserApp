## Como dividir planilhas do Excel em arquivos separados

Escolha uma pasta de trabalho `.xlsx` local. Confira os nomes e intervalos usados das planilhas e selecione as abas desejadas. Uma aba selecionada é baixada como um único arquivo XLSX. Várias abas são baixadas em um ZIP com uma pasta de trabalho separada para cada planilha. Por exemplo, selecionar January e February gera `January.xlsx` e `February.xlsx`.

Cada arquivo tem uma planilha visível com o nome original da aba. A ferramenta ajusta nomes de arquivo que contenham caracteres reservados ou que seriam iguais. Sua pasta de trabalho original permanece no dispositivo e não é alterada.

## O que acontece com as fórmulas?

Cada nova pasta de trabalho contém os valores salvos das células. Uma fórmula que se refere a outra aba mantém seu último resultado salvo, permitindo compartilhar um resumo sem incluir a planilha de origem. A fórmula em si é removida. O navegador não recalcula a pasta de trabalho. Se faltarem resultados, essas células ficam em branco. Recalcule e salve no Excel antes de dividir se os valores precisarem ser atualizados.

## O que conferir antes de compartilhar

Inicialmente, apenas as planilhas visíveis são selecionadas. Uma planilha oculta ou muito oculta se torna visível se você escolher exportá-la. **Linhas e colunas ocultas são incluídas.** Confira os dados exportados, inclusive resultados salvos de outras planilhas, antes de enviá-los.

Texto, números, datas, formatos numéricos comuns e células mescladas são mantidos. Cores, fontes, gráficos, imagens, comentários, links e configurações da pasta de trabalho são omitidos. Esta ferramenta aceita pastas XLSX não criptografadas. Para um arquivo antigo, use primeiro [XLS para XLSX](../xls-to-xlsx-converter/).

Para exportar um CSV por planilha, use o [exportador de dados de planilhas](../spreadsheet-data-export/). Para dividir uma tabela por número de linhas ou tamanho, use o [divisor de CSV](../csv-splitter/).

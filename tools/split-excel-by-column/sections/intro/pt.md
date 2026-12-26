## Dividir uma planilha Excel em vários arquivos

Abra uma pasta de trabalho XLSX, escolha uma planilha visível e selecione a coluna que identifica cada grupo. Confira os valores, as quantidades de linhas e os nomes dos arquivos antes de baixar o ZIP. Extraia o arquivo para obter um arquivo Excel por grupo. O processamento acontece no navegador.

Por exemplo, uma lista de pedidos tem três linhas com as regiões Leste, Oeste e Leste. Escolha a coluna de região para obter dois arquivos. O arquivo Leste contém o primeiro e o terceiro pedido na ordem original. O arquivo Oeste contém apenas o segundo. Cada arquivo começa com o mesmo cabeçalho.

## Como as linhas são agrupadas

A primeira linha não vazia é o cabeçalho. As letras das colunas ajudam a distinguir títulos duplicados ou ausentes. Linhas vazias são ignoradas. Linhas com a célula de agrupamento vazia vão para um arquivo separado. Maiúsculas, minúsculas e espaços fazem diferença. Um número e os mesmos dígitos salvos como texto são valores distintos. Os arquivos são numerados para que nomes semelhantes não sobrescrevam uns aos outros.

Escolha uma coluna com até 500 grupos. Se um identificador único de pedido criar arquivos demais, tente uma região ou um departamento. Para abas existentes, use o [divisor de pasta de trabalho Excel](../excel-workbook-splitter/). Para partes de tamanho fixo, use o [divisor de CSV](../csv-splitter/).

## O que as novas pastas de trabalho contêm

Cada arquivo contém as linhas selecionadas com seus valores salvos e formatos de número. Fórmulas, links, comentários, estilos visuais e gráficos são omitidos. Se as fórmulas não tiverem resultados salvos, recalcule e salve a pasta de trabalho no Excel. Desfaça a mesclagem das células antes de dividir.

**Linhas ocultas ou filtradas e colunas ocultas são incluídas e ficam visíveis.** Remova colunas confidenciais e confira os arquivos exportados antes de compartilhá-los. Planilhas ocultas são ignoradas.

## Transformar células de planilha em tabela HTML

Copie um intervalo do Excel ou Google Sheets e cole aqui. Você também pode abrir um arquivo CSV ou TSV em UTF-8. Células de planilha geralmente usam tabulações. Se a prévia dividir um valor no lugar errado, escolha um delimitador manualmente. Vírgulas, tabulações, pontos e vírgulas e barras verticais são aceitos.

Por exemplo, o registro CSV `001,"Tea, green",4` tem três campos. As aspas mantêm a vírgula no segundo campo. Os zeros iniciais de `001` permanecem intactos. Use duas aspas duplas para uma aspa literal dentro de um campo entre aspas. Linhas vazias são ignoradas, mas células vazias contam. Todos os registros precisam ter a mesma quantidade de campos. Para corrigir um campo ausente, use o [editor CSV](/pt/tools/csv-editor/).

## Criar cabeçalhos significativos

Use a primeira linha para nomes de colunas e a primeira coluna para rótulos de linhas quando identificarem o restante de cada linha. O conversor adiciona `scope="col"` ou `scope="row"` às células `<th>` correspondentes. Um `<caption>` curto pode identificar a tabela para usuários de leitores de tela, por exemplo, “Preços de café em euros”. Consulte o [guia do W3C para tabelas com dois cabeçalhos](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Copiar o código ou salvar uma página

**Copiar HTML** copia apenas a tabela para um site ou CMS. **Baixar HTML** salva uma página UTF-8 completa. A prévia usa os estilos do site. A tabela gerada não tem estilo próprio, então pode herdar o CSS da página. Quebras de linha entre aspas se tornam `<br>`, e texto como `<b>` é escapado em vez de interpretado como marcação.

A conversão ocorre no navegador. O limite de entrada é 64 KiB, 2.000 células e 50 colunas. Para um README do GitHub, experimente o [editor de tabelas Markdown](/pt/tools/markdown-table-editor/).

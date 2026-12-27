## Como transformar CSV ou células do Excel em tabela LaTeX

Cole dados CSV ou células do Excel ou Planilhas Google, ou abra um arquivo CSV ou TSV em UTF-8. O conversor detecta vírgulas, tabulações, pontos e vírgulas e barras verticais. Se a contagem de colunas estiver errada, escolha o delimitador. Se tiver uma pasta de trabalho inteira, [exporte uma planilha para CSV](../spreadsheet-data-export/) primeiro.

O alinhamento vale para todas as colunas. Com os cabeçalhos ativos, a primeira linha fica em negrito com um traço abaixo. Cole o resultado no corpo do documento ou salve como `table.tex` e inclua com `\input{table.tex}`. O arquivo contém apenas um trecho `tabular`. Para inserir legenda ou numeração, coloque o trecho em um ambiente `table`.

## O que acontece com os caracteres especiais?

A linha de dados `"Research & development",25%` vira `Research \& development & 25\% \\`. O primeiro & aparece como texto e o segundo separa as colunas. As aspas que delimitam os campos são removidas na leitura. Valores como `0012` preservam os zeros à esquerda.

Cifrões, sublinhados e barras invertidas são tratados como texto. Quebras de linha entre aspas viram espaços. Adicione fórmulas após a conversão. Para textos em vários idiomas, use, por exemplo, XeLaTeX com fontes que incluam os caracteres necessários.

## Linhas padrão ou booktabs?

Por padrão, `\hline` dispensa pacotes extras. Para obter mais espaço e variar a espessura dos traços como em artigos científicos, ative **booktabs** e adicione `\usepackage{booktabs}` antes de `\begin{document}`. O código usa `\toprule` no topo, `\midrule` abaixo dos cabeçalhos e `\bottomrule` na base.

Não há quebra automática de texto nas células nem divisão da tabela entre páginas. Remova colunas desnecessárias no [editor de CSV](../csv-editor/) e confira o resultado no documento ou no [visualizador de LaTeX](../latex-previewer/).

## Como converter uma tabela Markdown para CSV

Cole o Markdown original de um README, de uma anotação ou de uma resposta de chat. Você também pode abrir um arquivo `.md` em UTF-8. Se houver várias tabelas, escolha uma pelos títulos das colunas. A prévia mostra até 10 linhas. Ao copiar ou baixar, você exporta toda a tabela selecionada, inclusive o cabeçalho.

Esta tabela tem duas colunas. No Markdown, os dois-pontos alinham as quantidades à direita.

```markdown
| Item       | Quantidade |
| ---------- | ---------: |
| Chá, verde |          2 |
| Café       |          3 |
```

O CSV omite a linha de alinhamento. A vírgula do primeiro item fica dentro do campo entre aspas.

```csv
"Item","Quantidade"
"Chá, verde","2"
"Café","3"
```

## Por que uma tabela não aparece ou tem colunas a mais?

Use a sintaxe do GitHub com barras verticais, uma linha de cabeçalho e uma linha separadora com o mesmo número de colunas. Deixe uma linha em branco antes e depois da tabela para separá-la do texto. Tabelas em blocos de código são tratadas como exemplos. Remova os acentos graves que delimitam o bloco para converter a tabela. Se você copiou a tabela como ela aparece em uma página da web, use o [conversor de tabela HTML para CSV](/pt/tools/html-to-csv-converter/).

Digite `A \| B` para manter uma barra vertical dentro da célula. Coloque uma barra invertida antes da barra vertical, mesmo em trechos de código em linha. O conversor preserva o texto dos links e do código em linha, remove as marcas de ênfase e duplica as aspas dentro dos campos CSV.

## Como abrir o arquivo em uma planilha

O arquivo baixado inclui uma marca de ordem de bytes (BOM) UTF-8 para ajudar a planilha a reconhecer acentos e outros caracteres. Os valores que parecem fórmulas recebem um apóstrofo no início. Importe os identificadores como texto para preservar os zeros à esquerda. Use o [editor de CSV](/pt/tools/csv-editor/) para alterar valores ou o [editor de tabelas Markdown](/pt/tools/markdown-table-editor/) para fazer a conversão inversa.

## Abrir um ficheiro BibTeX no Excel ou Google Sheets

Exporte a biblioteca do Zotero ou JabRef como ficheiro `.bib` em UTF-8 ou use a bibliografia de um projeto LaTeX. Largue o ficheiro aqui, verifique a pré-visualização e descarregue o CSV. Importe-o com uma vírgula como separador. Defina as colunas de identificadores como texto para preservar os zeros iniciais.

Cada entrada torna-se uma linha na ordem original. As chaves de citação repetidas permanecem em linhas separadas. O conversor funciona no navegador e aceita ficheiros até 10 MiB e tabelas até um milhão de células.

## O que acontece aos campos BibTeX?

Para uma entrada que começa com `@article{parks2024,`, as duas primeiras colunas são `citation_key` com o valor `parks2024` e `entry_type` com o valor `article`. Os nomes dos campos tornam-se cabeçalhos de coluna em minúsculas. Um campo como `author = {Lee, Kim and Costa, Ana}` torna-se uma célula com **Lee, Kim and Costa, Ana**. Os campos em falta ficam vazios.

As chavetas ou aspas exteriores dos valores simples são removidas. As chavetas internas, os comandos LaTeX, os nomes de macros e as expressões unidas por `#` permanecem como texto. O conversor ignora comentários, definições `@string` e blocos `@preamble`. Não expande macros nem herda campos de outras entradas. Um apóstrofo inicial protege texto que uma folha de cálculo poderia interpretar como fórmula.

## Analisar referências para uma revisão da literatura

Filtre por ano ou palavras-chave, adicione uma coluna para as decisões de seleção e use o [removedor de duplicados CSV](../csv-duplicate-remover/) para verificar DOI repetidos. Reveja as notas e os caminhos dos anexos antes de partilhar. Guarde a bibliografia original para as citações.

Para exportações RIS, use o [conversor de RIS para CSV](../ris-to-csv-converter/). Para criar uma lista de referências formatada, use o [conversor de bibliografia](../bibliography-converter/).

## Como abrir um arquivo RIS no Excel

Exporte suas referências de uma base de pesquisa ou gerenciador como Zotero ou EndNote. Escolha RIS e inclua resumos e palavras-chave se forem necessários para a triagem. Solte o arquivo UTF-8 aqui, confira a prévia e baixe o CSV. No Excel ou Google Planilhas, importe-o como arquivo separado por vírgulas. Defina colunas de identificadores e datas como texto para preservar zeros iniciais e datas originais.

Cada referência vira uma linha, inclusive duplicatas. O conversor funciona localmente e não busca metadados ausentes. O limite é de 10 MiB por arquivo e um milhão de células por tabela.

## O que significam os cabeçalhos?

O CSV mantém as etiquetas RIS originais de dois caracteres como cabeçalhos. Um registro começa com `TY` (tipo) e termina com `ER`, que marca o limite e não tem coluna. Campos comuns incluem `TI` para título, `AU` para autor, `PY` para data de publicação, `DO` para DOI, `AB` para resumo e `KW` para palavras-chave.

Por exemplo, duas linhas `AU` com **Lee, Kim** e **Costa, Ana** tornam-se **Lee, Kim | Costa, Ana** em uma célula. Linhas continuadas são unidas com espaços. Campos ausentes ficam vazios. Etiquetas alternativas como `TI` e `T1` permanecem em colunas separadas, mesmo quando a prévia mostra ambas como títulos. Um apóstrofo inicial protege textos que a planilha poderia interpretar como fórmula.

## Preparando uma revisão de literatura

Ordene a planilha por ano ou acrescente colunas para decisões de inclusão e notas. Guarde o arquivo RIS como biblioteca original. Para BibTeX ou citações formatadas, use o [conversor bibliográfico](/pt/tools/bibliography-converter/). Para revisar DOIs repetidos antes da triagem, experimente o [removedor de duplicatas CSV](/pt/tools/csv-duplicate-remover/).

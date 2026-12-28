## Converter instruções INSERT em CSV

Cole uma ou mais instruções `INSERT INTO` ou abra um arquivo SQL UTF-8. A conversão ocorre no navegador sem conexão com banco de dados. A prévia é atualizada enquanto você edita. Copie ou baixe o CSV completo para revisar dados iniciais em uma planilha.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

A lista de colunas fornece o cabeçalho. Sem ela, o CSV começa com a primeira linha de dados. Mantenha consistentes o nome da tabela, esquema opcional, ordem das colunas e aspas dos identificadores. Separe instruções com ponto e vírgula.

## Qual SQL posso usar?

Use `INSERT INTO … VALUES` simples com números decimais, booleanos, `NULL` e strings entre aspas simples. Duplique apóstrofos dentro de uma string. Vírgulas e quebras de linha dentro de strings permanecem no mesmo campo. Barras invertidas em strings comuns são literais. Em strings de escape PostgreSQL, apenas barras invertidas duplicadas e apóstrofos escapados são aceitos. Use aspas duplas ou crases em identificadores com espaços.

Esta ferramenta lê linhas literais. Ela não executa consultas, avalia funções, aplica valores padrão ou restaura um dump de banco. Remova antes definições de esquema e outras instruções. Para um banco SQLite real, abra o [visualizador SQLite](/pt/tools/sqlite-viewer/). Para gerar instruções de linhas de planilha, use [CSV para SQL INSERT](/pt/tools/csv-to-sql-insert-converter/).

## NULL, texto e fórmulas de planilha

Por padrão, SQL `NULL` e uma string vazia geram um campo vazio. A opção NULL escreve `NULL` para valores ausentes, que fica igual à string literal `'NULL'`. CSV não armazena tipos de banco de dados.

A proteção contra fórmulas adiciona apóstrofo ao texto que pode ativar fórmulas em planilhas. Desative apenas para entradas confiáveis se precisar do texto original. Importe identificadores como texto para manter zeros iniciais e números longos. O [editor CSV](/pt/tools/csv-editor/) ajuda a examinar os campos exportados.

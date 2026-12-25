## Transforme uma resposta de API em linhas SQL

Cole um objeto JSON ou array de objetos ou abra um arquivo UTF-8. Escolha o banco que executará as instruções e insira o nome de uma tabela existente sem aspas ao redor. Insira o esquema separadamente se necessário. Confira a prévia antes de copiar ou baixar o SQL. O conversor funciona localmente e nunca se conecta ao banco.

Por exemplo, com SQLite e a tabela `users`, esta entrada

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

produz

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Como valores JSON são mapeados para SQL

Cada chave distinta de nível superior se torna um nome de coluna entre aspas. Uma chave ausente e JSON `null` produzem SQL `NULL`, então um campo ausente não ativa o valor padrão da coluna. Strings vazias permanecem vazias. O SQLite considera idênticos nomes de colunas ASCII que diferem apenas em maiúsculas.

Números são emitidos como escritos. O banco e o tipo da coluna determinam a precisão armazenada. Mantenha identificadores como `"0012"` como strings em colunas de texto. Booleanos tornam-se `TRUE` ou `FALSE` no PostgreSQL e `1` ou `0` no SQLite.

Objetos e arrays aninhados permanecem juntos como texto JSON. Para dividir propriedades aninhadas em colunas, use primeiro o [achatador JSON](../json-flattener/). Para dados de planilha, use o [conversor de CSV para SQL](../csv-to-sql-insert-converter/).

A saída usa lotes de até 500 linhas. Confira tipos de colunas, restrições e permissões antes de executar. Repetir uma inserção pode duplicar dados ou violar uma restrição de unicidade.

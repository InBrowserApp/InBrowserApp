## Transforme uma coluna em filtro SQL

Copie uma coluna sem cabeçalho e cole um valor por linha. Escolha **IN** para correspondências ou **NOT IN** para excluí-las. Copie o trecho após o nome da coluna na consulta. O gerador funciona localmente sem conexão com banco de dados.

Estes três códigos produzem a consulta mostrada no modo texto.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

O apóstrofo é duplicado no literal SQL. A vírgula continua no último código. Se os valores estiverem em uma linha separada por vírgulas, use primeiro o [conversor de listas](/pt/tools/comma-separated-list-converter/) para colocar cada item em uma linha.

## Quando usar números inteiros?

Use **Texto** para CEPs, números de conta com zeros iniciais e nomes. Informe valores brutos sem aspas SQL. O modo inteiro aceita números inteiros com sinal opcional e remove zeros iniciais. Ele preserva todos os dígitos de IDs grandes, mas a coluna do banco precisa aceitar seu intervalo.

Linhas vazias são ignoradas. Desative a remoção de espaços se os espaços externos forem importantes. Ao remover duplicados, a primeira ocorrência após a formatação é mantida. Para listas longas, coloque cada valor SQL em uma linha e use o [formatador SQL](/pt/tools/sql-formatter-and-linter/) para o restante da consulta.

## Como NULL e barras invertidas são tratados?

No modo texto, NULL vira a string `'NULL'`. Um valor nulo no banco exige `IS NULL`. Para incluir linhas sem código e excluir valores específicos, use uma condição como `code NOT IN ('A', 'B') OR code IS NULL`.

Use SQLite ou PostgreSQL com `standard_conforming_strings` ativado. Barras invertidas permanecem literais. Outras configurações e bancos podem interpretá-las de outra forma. No código da aplicação, vincule valores como parâmetros da consulta. Para grandes conjuntos, considere carregar uma tabela de preparação e fazer uma junção.

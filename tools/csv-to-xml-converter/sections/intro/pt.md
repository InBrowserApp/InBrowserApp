## Como converter CSV em XML

Cole um intervalo de planilha ou abra um arquivo CSV ou TSV UTF-8. Confira o separador detectado na prévia. Mantenha a opção de cabeçalho ativada se a primeira linha contiver os nomes das colunas. Caso contrário, a primeira linha vira dados e as colunas são chamadas `column1`, `column2` e assim por diante.

O elemento raiz envolve o documento. Cada linha de dados vira um elemento filho. Para um catálogo de produtos, altere `rows` para `catalog` e `row` para `product`. Com o cabeçalho `sku,title`, o registro `001,"Tea & coffee, 2 kg"` produz este XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## O que acontece com nomes de colunas incomuns?

Cabeçalhos únicos como `sku` tornam-se nomes de elementos. Se algum cabeçalho estiver vazio, repetido ou fora das regras de nomeação aceitas, cada valor usa um elemento field, por exemplo `<field name="Unit price">12.50</field>`. Isso preserva a grafia e a ordem das colunas. Renomeie os cabeçalhos no [editor de CSV](/pt/tools/csv-editor/) se o importador exigir tags específicas.

## Preparar uma importação

Os valores permanecem como texto. Células vazias produzem elementos vazios. Coloque entre aspas os campos que contêm o separador ou quebras de linha e duplique as aspas internas. Linhas vazias são ignoradas. Cada registro precisa ter o mesmo número de campos.

A conversão ocorre localmente. A entrada é limitada a 256 KiB, 100 colunas e 50.000 células. A saída XML é limitada a 2 MiB. Para um esquema exigido, confira o resultado com o [validador de esquema XML](/pt/tools/xml-schema-validator/). Para extrair linhas de um documento existente, use [XML para CSV](/pt/tools/xml-to-csv-converter/).

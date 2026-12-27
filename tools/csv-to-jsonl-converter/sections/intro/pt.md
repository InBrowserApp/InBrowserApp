## Como converter CSV em JSON Lines

Cole um intervalo de uma folha de cálculo ou abra um ficheiro CSV ou TSV em UTF-8. Verifique o separador detetado na pré-visualização. Por predefinição, a primeira linha fornece as chaves JSON. Cada cabeçalho tem de ser único e não vazio. Se o ficheiro começar com dados, desative a opção da primeira linha para gerar chaves como `column1` e `column2`.

Cada registo torna-se um objeto JSON separado. As linhas vazias são ignoradas e as células vazias permanecem cadeias vazias. Coloque entre aspas os campos que contenham um separador ou uma quebra de linha. Uma quebra de linha num campo entre aspas é escapada, por exemplo como `\n`, mantendo o objeto numa só linha. A conversão ocorre localmente no navegador.

## Exemplo com código de produto

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Com a deteção de valores ativada, as quantidades tornam-se números. O zero inicial mantém cada código de produto como texto.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Deixe a deteção desativada para números de conta e outros identificadores. Por predefinição, cada valor é uma cadeia. A deteção reconhece números JSON e os literais em minúsculas `true`, `false` e `null`, mesmo em campos CSV entre aspas. O conversor escreve diretamente os valores numéricos, mas alguns leitores arredondam números inteiros grandes. Datas, vírgulas decimais e valores rodeados de espaços permanecem texto.

## Quando usar JSONL ou NDJSON

[JSON Lines](https://jsonlines.org/) e NDJSON separam os registos com uma quebra de linha. Importações em lote como o BigQuery podem ler um objeto de cada vez. O ficheiro UTF-8 transferido não tem marca de ordem de bytes e termina com uma quebra de linha. A cópia e a transferência incluem todos os registos, mesmo quando a pré-visualização é reduzida.

Use o [visualizador JSONL](../jsonl-viewer/) para examinar registos individuais. Para uma API que espera uma única matriz, escolha [CSV para JSON](../csv-to-json-converter/). Para devolver os registos a uma folha de cálculo, use [JSONL para CSV](../jsonl-to-csv-converter/).

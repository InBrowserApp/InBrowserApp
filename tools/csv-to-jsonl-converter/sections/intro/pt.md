## Como converter CSV em JSON Lines

Cole um intervalo de uma planilha ou abra um arquivo CSV ou TSV em UTF-8. Verifique o separador detectado na pré-visualização. Por padrão, a primeira linha fornece as chaves JSON. Cada cabeçalho tem de ser único e não vazio. Se o arquivo começar com dados, desative a opção da primeira linha para gerar chaves como `column1` e `column2`.

Cada registro torna-se um objeto JSON separado. As linhas vazias são ignoradas e as células vazias permanecem strings vazias. Coloque entre aspas os campos que contenham um separador ou uma quebra de linha. O conversor representa uma quebra de linha dentro de um campo entre aspas com uma sequência de escape como `\n`. Assim, o objeto fica em uma única linha. A conversão ocorre localmente no navegador.

## Exemplo com código de produto

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Com a detecção de valores ativada, as quantidades tornam-se números. O zero inicial mantém cada código de produto como texto.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Deixe a detecção desativada para números de conta e outros identificadores. Por padrão, cada valor é uma string. A detecção reconhece números JSON e os literais em minúsculas `true`, `false` e `null`, mesmo em campos CSV entre aspas. O conversor escreve diretamente os valores numéricos, mas alguns leitores arredondam números inteiros grandes. Datas, vírgulas decimais e valores rodeados de espaços permanecem texto.

## Quando usar JSONL ou NDJSON

[JSON Lines](https://jsonlines.org/) e NDJSON separam os registros com uma quebra de linha. Em uma importação em lote, o BigQuery pode ler um objeto por vez. O arquivo UTF-8 baixado não tem marca de ordem de bytes e termina com uma quebra de linha. Ao copiar ou baixar, você recebe todos os registros, mesmo que a prévia mostre apenas o início.

Use o [visualizador JSONL](../jsonl-viewer/) para examinar registros individuais. Para uma API que espera um único array, escolha [CSV para JSON](../csv-to-json-converter/). Para levar os registros de volta a uma planilha, use [JSONL para CSV](../jsonl-to-csv-converter/).

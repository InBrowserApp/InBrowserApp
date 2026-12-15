## Como converter um array JSON em JSON Lines

Escolha **JSON → JSONL** e cole um array JSON. Selecione **Converter para JSONL** para colocar cada elemento em uma linha separada. A conversão começa assim que você abre um arquivo com codificação UTF-8 ou carrega o exemplo. Para arquivos com extensão `.jsonl` ou `.ndjson`, o conversor seleciona automaticamente o sentido inverso.

Por exemplo, uma API pode retornar dois eventos em um único array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

O arquivo JSONL contém dois registros, sem colchetes em volta do conjunto nem vírgulas entre as linhas.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Como converter JSONL ou NDJSON em um array JSON

Escolha **JSONL → JSON** para reunir entradas de log ou registros exportados em um único array. Cada linha que não estiver em branco deve conter um único valor JSON completo. Um registro pode ser um objeto, uma string, um número, um valor booleano, `null` ou um array. Um array aninhado permanece como um único elemento.

O conversor ignora as linhas em branco e, se algum registro estiver incompleto, indica o número da linha no arquivo original. Corrija a linha e faça a conversão novamente ou abra o [Visualizador e validador de JSONL](/pt/tools/jsonl-viewer/) para conferir cada registro.

## O que permanece igual durante a conversão?

O conversor preserva a ordem dos registros, todos os dígitos de IDs numéricos como `9007199254740993` e os espaços nas strings. Para manter o registro em uma só linha, use a sequência de escape `\n` para representar as quebras de linha dentro das strings. Um objeto JSON isolado ocupa uma linha. Ao converter essa linha de volta para JSON, você obtém um array que contém o objeto. Um array vazio gera um arquivo JSONL vazio.

Os arquivos ficam no navegador. Você pode copiar ou baixar o resultado completo mesmo quando a prévia mostra apenas uma parte. Se precisar de uma planilha com uma linha por objeto, use o [Conversor de JSONL para CSV](/pt/tools/jsonl-to-csv-converter/).

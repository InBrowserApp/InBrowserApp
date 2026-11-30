## O que são JSONL e NDJSON?

JSON Lines (JSONL) e JSON delimitado por quebras de linha (NDJSON) armazenam um valor JSON completo por linha. Os aplicativos normalmente gravam um objeto para cada entrada de log, evento ou linha exportada. Arrays, strings, números, valores booleanos e `null` também são válidos. Cada linha é independente, então os programas podem ler ou adicionar registros à medida que chegam. O formato é comum em logs estruturados, fluxos de eventos, exportações de bancos de dados e conjuntos de dados para aprendizado de máquina.

## Como abrir um arquivo JSONL e pesquisar nele

Abra ou solte um arquivo local `.jsonl`, `.ndjson`, `.log` ou de texto, ou cole o conteúdo no campo de origem. O visualizador verifica cada linha assim que os dados estão disponíveis. Selecione um registro para ver o JSON formatado ou copie seu texto original. A pesquisa procura nos nomes e valores dos campos como estão no texto original, sem distinguir maiúsculas de minúsculas. Os números das linhas correspondem ao arquivo original mesmo quando você pesquisa ou muda de página.

Os arquivos e o texto colado são processados localmente no navegador.

## Como encontrar e corrigir linhas inválidas em NDJSON

Selecione **Apenas erros** para reunir as linhas com erro. Expanda uma linha para consultar a mensagem do analisador e o texto original. O número da linha indica onde encontrá-la no editor. Enquanto corrige os erros, você pode continuar consultando os registros válidos.

Entre as causas comuns estão registros incompletos, chaves sem aspas, vírgulas no final de objetos ou arrays e registros divididos em várias linhas. Use texto UTF-8 com um valor por linha. São aceitas as quebras de linha LF e CRLF do Windows. Linhas em branco são sinalizadas como erros e uma quebra de linha final é permitida. A validação verifica a sintaxe JSON em cada linha. Os registros podem ter campos diferentes e a ferramenta não verifica a conformidade com um JSON Schema.

## Quando usar o Formatador JSON

Use o [Formatador JSON](../json-formatter/) para um único documento JSON, como uma resposta de API com indentação ou um array que contém vários objetos. Use este visualizador se cada linha física for um registro separado, sem vírgulas entre as linhas nem um array envolvendo o conteúdo.

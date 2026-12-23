## Converta registros XML em linhas de planilha

Cole XML ou abra um arquivo UTF-8. O conversor sugere um elemento repetido. Confira o caminho e a quantidade de correspondências, escolha vírgula, ponto e vírgula ou tabulação e baixe o resultado. O processamento permanece no navegador.

Por exemplo, com dois elementos `<item>` dentro de `<catalog>`, selecione `/catalog/item` para obter duas linhas. Uma entrada como `<item id="007"><name>Tea</name></item>` produz `item/@id` e `item/name` com os valores `007` e `Tea`. Importe a coluna de ID como texto na planilha para manter os zeros à esquerda.

## Como os campos XML aninhados são tratados?

- Os nomes dos elementos formam caminhos separados por `/`. Atributos começam com `@`. Prefixos de namespace permanecem nos nomes. Declarações de namespace são omitidas.
- Campos repetidos usam colunas separadas como `item/tag` e `item/tag[2]`. Valores ausentes e campos vazios aparecem como células vazias. As colunas seguem a ordem em que os campos aparecem pela primeira vez.
- Escolher um elemento de linha mais profundo exclui seus ancestrais e irmãos. Por exemplo, `/catalog/item/tag` gera uma linha por tag, sem o ID do item.

## O que conferir antes de abrir o CSV?

Campos com separadores, aspas ou quebras de linha são colocados entre aspas automaticamente. Para valores que possam ser executados como fórmulas de planilha, o conversor oferece um prefixo de apóstrofo ativado por padrão. Mantenha-o ativado para dados desconhecidos.

CSV funciona melhor com registros regulares. Ele não preserva a ordem do texto misturado com elementos filhos nem distingue valores ausentes de vazios. Para dados hierárquicos, experimente o [conversor de XML para JSON](/pt/tools/xml-to-json-converter/). Para editar a tabela resultante, abra o [editor de CSV](/pt/tools/csv-editor/).

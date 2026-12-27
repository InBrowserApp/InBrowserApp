## Como combinar duas colunas linha a linha

Cole uma lista em cada coluna, na mesma ordem. A primeira linha de uma lista é unida à primeira da outra, a segunda à segunda e assim por diante. Você pode associar nomes a endereços de e-mail, juntar nomes e sobrenomes ou adicionar etiquetas a códigos de produto sem uma fórmula de planilha.

Por exemplo, cole estes códigos e etiquetas em colunas separadas. Escolha **Personalizado** e digite `-` com um espaço de cada lado do hífen.

| Primeira coluna | Segunda coluna | Texto combinado |
| --------------- | -------------- | --------------- |
| A01             | Blue           | A01 - Blue      |
| A02             |                | A02 -           |
| A03             | Red            | A03 - Red       |

A linha vazia mantém `Red` associado a `A03`. O segundo resultado também termina com o separador, incluindo o espaço final.

## O que acontece se as listas tiverem comprimentos diferentes?

A lista mais longa determina o número de linhas do resultado. As entradas ausentes ficam vazias e o separador permanece em todas as linhas. Uma única quebra de linha no final de uma coluna encerra a última linha. Cada quebra adicional acrescenta uma linha vazia. Espaços e entradas duplicadas são preservados.

Escolha **Tabulação** para colar em duas colunas de uma planilha, **Espaço** para nomes ou **Nenhum** para unir fragmentos de código diretamente. Use **Trocar colunas** para inverter a ordem. Copie o resultado ou baixe um arquivo de texto UTF-8. Os valores são texto simples; verifique dados não confiáveis antes de colá-los em uma planilha que interpreta fórmulas.

## Quando a ordem das linhas é diferente

Se as listas estiverem classificadas de forma diferente, [una arquivos CSV por uma coluna correspondente](../join-csv-files/), como um ID de produto. Para associar cada item a todas as opções possíveis, use o [gerador de combinações de listas](../list-combination-generator/). Para acrescentar documentos inteiros em sequência, [combine arquivos de texto](../merge-text-files/).

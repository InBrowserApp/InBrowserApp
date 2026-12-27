## Repetir uma palavra ou um bloco de texto

Digite o texto uma vez, defina o número total de cópias e escolha o que ficará entre elas. O resultado é atualizado enquanto você digita. Com `Go`, 3 cópias e um espaço, você obtém `Go Go Go`. Com 1 cópia, o resultado é o texto original. O processamento ocorre no navegador.

## Qual separador devo escolher?

- **Nova linha** coloca cada cópia em uma linha separada. Repita um rótulo para preencher uma coluna de planilha ou use [Adicionar números de linha](../add-line-numbers/) para numerar as linhas.
- **Tabulação** coloca cópias de uma palavra em uma linha da planilha.
- **Nenhum** une as cópias diretamente. Repita `─` para criar uma linha divisória ou um emoji para testar a quebra de linha de um rótulo.
- **Personalizado** usa exatamente os caracteres digitados. Com `A`, 3 cópias e `|` como separador, o resultado é `A|A|A`.

Os espaços e as quebras de linha do texto inserido são preservados. Um bloco de duas linhas é repetido por inteiro. Nenhum separador é adicionado após a última cópia, então uma linha vazia no final da entrada pode criar espaço extra entre os blocos.

## Quanto texto posso gerar?

Escolha até 100.000 cópias dentro do limite de **1 MiB** de saída UTF-8, incluindo os separadores. Por exemplo, `😀` usa quatro bytes e um espaço usa um. Resultados longos têm uma prévia abreviada. Copie o texto ou baixe o arquivo TXT para obter todas as cópias. Para uma sequência de números diferentes, experimente o [gerador de lista de números](../number-list-generator/).

## Ordene chaves JSON antes de comparar arquivos

Cole o JSON ou abra um arquivo UTF-8. Por padrão, as chaves são ordenadas em ordem crescente. Escolha a ordem decrescente para inverter a comparação em cada objeto. Copie o resultado formatado ou baixe um arquivo JSON. O processamento ocorre no navegador.

Por exemplo, `{"z":2,"a":[{"y":1,"b":0},3]}` se torna `{"a":[{"b":0,"y":1},3],"z":2}` com indentação. O objeto dentro do array também é ordenado. O número `3` permanece na segunda posição porque a ordem do array pode ter significado.

Aplique a mesma ordem às duas versões de um arquivo de configuração antes de usar [Text Diff](../text-diff/). Assim, fica mais fácil identificar valores alterados. Para mudar apenas o espaçamento, use [JSON Formatter](../json-formatter/).

## Como os nomes das propriedades são comparados?

O ordenamento compara nomes decodificados por unidades de código UTF-16, diferenciando maiúsculas de minúsculas. Em ordem crescente, `"10"` vem antes de `"2"` e `"Z"` antes de `"a"`. A ordem é igual em todos os idiomas da interface. As strings mantêm suas sequências de escape, e números como `9007199254740993`, `-0` e `1.20e+3` mantêm sua grafia original.

## Por que a entrada foi rejeitada?

Nomes duplicados podem fazer um leitor JSON descartar um valor. No mesmo objeto, `"a"` e `"\u0061"` nomeiam a mesma chave. Resolva duplicatas antes de ordenar. Cada objeto em um array ainda pode ter sua própria chave `"a"`.

Use JSON estrito com aspas duplas. Para comentários, vírgulas finais ou aspas ausentes, revise as alterações sugeridas pelo [JSON Repair](../json-repair/). Os limites são 1 MiB de entrada, 50.000 valores incluindo contêineres, 64 níveis de aninhamento e 2 MiB de saída formatada. A indentação pode aumentar muito arquivos profundamente aninhados.

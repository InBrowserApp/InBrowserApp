## Monte uma tabela-verdade e um mapa de Karnaugh

Escolha duas, três ou quatro variáveis. Selecione uma saída na tabela-verdade ou no mapa de Karnaugh para alternar entre `0`, `1` e `X`. A mudança aparece nas duas visualizações. Os números pequenos no mapa são os índices das linhas da tabela-verdade. A célula `5` do mapa de quatro variáveis, por exemplo, corresponde a `A B C D = 0 1 0 1`.

Escolha **Soma de produtos** (SOP) ou **Produto de somas** (POS) para ver uma expressão booleana mínima. Selecione um grupo para destacar suas células e use **Copiar expressão** para copiar o resultado. **Limpar** redefine as saídas da tabela atual para `0`. A tabela de cada tamanho fica guardada enquanto você muda o número de variáveis. Use **Desfazer** para recuperar a tabela anterior depois de alterar um valor, limpar a tabela ou carregar um exemplo.

## Experimente um grupo que conecta as bordas do mapa

No exemplo inicial de quatro variáveis, as células com valor `1` são `0, 2, 5, 7, 8, 10, 13, 15`. Os cabeçalhos de linhas e colunas seguem a ordem do código Gray `00, 01, 11, 10`, por isso as células vizinhas diferem por um único bit de entrada. A borda esquerda é vizinha da direita, e a superior é vizinha da inferior.

Os quatro cantos têm `B = 0` e `D = 0` em comum, o que dá o termo `B'D'`. As células `5, 7, 13, 15` têm `B = 1` e `D = 1` em comum, o que dá `BD`. Juntos, formam a expressão simplificada `B'D' + BD`, verdadeira sempre que `B` e `D` têm o mesmo valor.

## O que são SOP, POS e valores indiferentes?

A **soma de produtos (SOP)** agrupa as células com valor `1`. Cada grupo gera um termo AND, e a operação OR combina os termos. O **produto de somas (POS)** agrupa as células com valor `0`. Cada grupo gera um termo OR, e a operação AND combina os termos. O apóstrofo marca a negação, então `B'` significa NOT B.

Defina a saída como `X` quando ambos os valores forem aceitáveis para a combinação de entradas. O grupo pode incluir essas células se elas ajudarem a reduzir o número de termos ou de ocorrências das variáveis. A ferramenta minimiza primeiro o número de termos e depois o número de ocorrências das variáveis. Expressões diferentes podem atingir o mesmo mínimo.

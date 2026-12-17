## Como inserir um sistema de equações lineares

Escolha 2 × 2 para duas equações com as incógnitas x e y ou 3 × 3 para três equações com x, y e z. Passe os termos com incógnitas para a esquerda e os termos independentes para a direita. Digite os coeficientes na mesma ordem em cada linha. Para `x − 2y = 5`, digite `1`, `-2` e `5`. Se uma incógnita não aparecer, digite 0. Use frações como `1/3` para evitar arredondamentos.

Uma bilheteria vendeu sete ingressos e arrecadou 18 reais. Cada ingresso infantil custa 2 reais e cada ingresso de adulto custa 3 reais. Se x é o número de ingressos infantis e y o de ingressos de adulto, as equações são `x + y = 7` e `2x + 3y = 18`. Foram vendidos três ingressos infantis e quatro de adulto. Substitua as incógnitas pelos valores encontrados para conferir a quantidade de ingressos, `3 + 4 = 7`, e a arrecadação, `2 × 3 + 3 × 4 = 18`.

## Método de Gauss-Jordan passo a passo

A matriz aumentada tem uma linha para cada equação. A última coluna contém os termos independentes. O método de Gauss-Jordan permite trocar duas linhas de posição, dividir uma linha por um número diferente de zero ou somar a uma linha um múltiplo de outra. Cada operação preserva as soluções do sistema.

No exemplo dos ingressos, `R2 ← R2 − 2 × R1` indica que devemos subtrair da segunda linha o dobro da primeira. O resultado é `y = 4`. Subtraindo esse valor de 7, obtemos `x = 3`.

## Quantas soluções o sistema tem?

- **Solução única**. O sistema é possível e determinado. Cada incógnita tem um valor definido.
- **Sem solução**. O sistema é impossível porque uma das linhas leva a uma contradição como `0 = 3`.
- **Infinitas soluções**. O sistema é possível e indeterminado. Há pelo menos uma incógnita livre e nenhuma contradição. No sistema formado por `x + y = 7` e `2x + 2y = 14`, você pode atribuir a y qualquer valor real t. Nesse caso, `x = 7 − t`.

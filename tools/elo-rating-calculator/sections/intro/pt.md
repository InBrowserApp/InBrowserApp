## Quantos pontos Elo você pode ganhar ou perder?

Informe o rating dos jogadores antes da partida e escolha um fator K para cada um. Leia a linha correspondente à vitória de A, ao empate ou à vitória de B. Cada célula mostra o novo rating e a variação em pontos. Inverta os jogadores para analisar a mesma partida do ponto de vista do adversário.

Por exemplo, se A tem 1.600 pontos e B tem 1.400, a pontuação esperada de A é de aproximadamente **75,97%**. Com K igual a 20 para ambos, A ganha **4,81** pontos se vencer, perde **5,19** se empatar ou perde **15,19** em caso de derrota. Quando os fatores K são iguais, a variação de B tem o mesmo valor absoluto e sinal oposto.

## Pontuação esperada e fórmula do Elo

Para os ratings A e B, a pontuação esperada de A é `E = 1 / (1 + 10^((B − A) / 400))`. A do outro jogador é `1 − E`. Se os jogadores têm o mesmo rating, a pontuação esperada de cada um é de meio ponto. Quando há possibilidade de empate, essa pontuação inclui metade da probabilidade de empate. Por si só, ela não revela a probabilidade de vitória.

Uma vitória vale 1 ponto, um empate vale 0,5 e uma derrota vale 0. A variação do rating é `K × (score − E)`, em que score é a pontuação obtida na partida. Some a variação ao rating inicial. Quanto maior o fator K, maior a mudança no rating para o mesmo resultado. Se os fatores K forem diferentes, a quantidade de pontos ganhos e perdidos pode variar de um jogador para o outro.

## Qual fator K usar?

Use o valor definido pelo seu clube ou pela competição. O exemplo usa 20. A calculadora aplica a escala de 400 pontos sem limitar a diferença de rating. Os valores exibidos são arredondados para duas casas decimais após o cálculo. Uma variação muito pequena pode ser arredondada para zero.

O cálculo do rating oficial de xadrez pode usar tabelas de pontuação, limites e atualizações por período de avaliação. Algumas plataformas online usam Glicko ou outros sistemas. Para um evento do clube, você também pode montar um [calendário de torneio](../tournament-bracket-scheduler/) e usar o [relógio de xadrez](../online-chess-clock/).

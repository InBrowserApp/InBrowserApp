## Quando usar o teste de postos sinalizados de Wilcoxon

Compare duas medições nas mesmas pessoas ou objetos, como pontuações antes e depois de um treino. Cole duas colunas sem cabeçalhos e mantenha cada par na mesma linha. Ordenar apenas uma coluna quebra o emparelhamento. Para grupos separados, use o [teste U de Mann–Whitney](../mann-whitney-u-test-calculator/), também chamado teste da soma dos postos de Wilcoxon.

O teste usa os sinais e as magnitudes relativas das mudanças. Pressupõe pares independentes e uma distribuição simétrica das diferenças. Sob a hipótese nula, essa distribuição está centrada em zero. Para estimar a **mudança média** e o seu intervalo de confiança, considere o [teste t emparelhado](../paired-t-test-calculator/).

## Como interpretar as somas dos postos

No exemplo, subtrair a primeira pontuação da segunda resulta em 4, 2, −1, 5, 3, 1, 2 e 0. Exclua o zero e ordene as sete diferenças absolutas da menor para a maior. As duas mudanças de magnitude 1 partilham os postos 1 e 2, pelo que cada uma recebe o posto 1,5.

A mudança negativa contribui com 1,5 para W−. A soma dos postos positivos é W+ = 26,5. A menor soma é W = 1,5 e o valor p bilateral exato é 0,046875. Trocar as colunas permuta W+ e W− e mantém W e o valor p inalterados.

## Por que os valores p podem diferir entre calculadoras

Para até 50 diferenças não nulas, esta calculadora conta todas as atribuições de sinais igualmente prováveis sob a hipótese nula, mantendo os postos empatados. No exemplo, 6 das 128 atribuições resultam numa menor soma dos postos igual ou inferior a 1,5. Com muito poucos pares, mesmo mudanças todas na mesma direção podem produzir um valor p elevado.

Para amostras maiores, a calculadora usa uma aproximação normal com variância ajustada para empates e uma correção de continuidade de 0,5 em direção à média. Outros programas podem manter os zeros ao atribuir postos ou omitir a correção. Um valor p pequeno indica evidência contra a hipótese nula. Não mede a dimensão nem a importância prática da mudança.

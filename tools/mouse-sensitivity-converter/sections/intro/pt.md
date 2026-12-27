## Ajuste a sensibilidade entre jogos

Escolha seu jogo atual e informe a sensibilidade e o DPI do mouse. Deixe o novo DPI em branco para manter a mesma configuração. Os resultados mostram a sensibilidade de cada jogo no DPI escolhido. Os valores copiados usam ponto decimal, mesmo que o navegador exiba vírgula.

Por exemplo, a 800 DPI, a sensibilidade `0.33` no VALORANT equivale a `1.05` no Counter-Strike 2 (CS2) e `3.5` no Overwatch 2. Nos três jogos, uma volta completa exige cerca de 49,48 cm de movimento. Ao mudar para 1600 DPI, o valor no CS2 cai pela metade para `0.525`.

## Como medir cm/360°

Em uma área de treino, mire em um ponto fixo sem usar zoom. Marque a posição do mouse, mova-o horizontalmente até voltar ao mesmo ponto após uma volta completa e meça o percurso em centímetros. Escolha a opção de distância medida e informe essa distância e o DPI que pretende usar. Isso também funciona quando o jogo de origem não está na lista.

## Por que o mesmo eDPI pode parecer diferente

Yaw é o ângulo horizontal em graus por unidade de movimento do mouse na sensibilidade 1. Os valores padrão usados aqui são `0.07` para VALORANT, `0.0066` para Overwatch 2 e `0.022` para CS2, Apex Legends e Team Fortress 2 (TF2). Como uma polegada equivale a 2,54 cm, a fórmula é `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. A [calculadora de eDPI](../edpi-calculator/) compara ajustes no mesmo jogo, onde o yaw permanece igual.

As estimativas pressupõem entrada linear e escala horizontal padrão. Aceleração do mouse, yaw personalizado e uso da mira podem alterar o resultado. Um [campo de visão](../gaming-fov-calculator/) diferente muda a velocidade aparente da cena. Se o jogo arredondar ou limitar o ajuste, use o valor disponível mais próximo e confira uma volta completa no treino.

## Converter o FOV horizontal e vertical

O campo de visão (FOV) indica quanto do mundo do jogo aparece na tela. O ângulo horizontal vai da borda esquerda à direita e o vertical, da borda superior à inferior. Escolha o ângulo informado pelo jogo, digite o valor em graus e a proporção da janela. Use o outro ângulo para manter o enquadramento em jogos que usam o outro eixo.

Em uma tela 16:9, 90° na horizontal equivalem a cerca de 58,72° na vertical. Em 3440 × 1440, os mesmos 90° correspondem a cerca de 45,43° na vertical. Informe a largura e a altura reais, pois a indicação 21:9 é aproximada.

## Configurar um monitor plano para simuladores de corrida

Escolha a opção de monitor e informe a diagonal visível em polegadas. Na posição habitual de pilotagem, meça a distância dos olhos ao centro da tela. Um monitor 16:9 de 27 polegadas a 60 cm ocupa cerca de 52,96° na horizontal e 31,30° na vertical. Ao se aproximar, os dois ângulos aumentam. Confira as dimensões com a [Calculadora de tamanho de tela e PPI](../screen-size-ppi-calculator/).

Os valores pressupõem uma única tela plana centralizada à sua frente. Telas curvas, monitores laterais inclinados e jogos com proporção de referência fixa ou controle sem indicação de graus exigem ajustes próprios. O FOV altera o enquadramento. Para o mouse, use a [Calculadora de eDPI](../edpi-calculator/).

## Como os ângulos são calculados

Em perspectiva com pixels quadrados, a razão entre as tangentes dos meios-ângulos é igual à proporção da tela. Para o ângulo horizontal H e o vertical V, vale `tan(H / 2) = tan(V / 2) × width / height`. Divida metade da largura da tela pela distância de visualização e multiplique o arco tangente do resultado por dois para obter H. Para V, use a altura no lugar da largura.

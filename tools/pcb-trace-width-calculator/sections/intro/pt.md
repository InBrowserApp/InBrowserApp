## Escolher a largura de uma pista PCB

Insira a corrente contínua, a espessura do cobre e a elevação de temperatura permitida. Compare as camadas externas e internas antes de rotear uma linha de alimentação. Para verificar uma pista existente, escolha **Calcular corrente** e informe sua menor largura em milímetros ou mil. Um mil equivale a 0,001 polegada ou 0,0254 mm.

Subtraia a temperatura ambiente da temperatura desejada da pista. Para uma placa a 40 °C e uma pista desejada a 50 °C, insira 10 °C. O peso do cobre é dado em onças por pé quadrado. As opções usam 35 µm por oz/ft². Escolha uma espessura personalizada se o fabricante informar outro valor final.

## Exemplo para uma pista de 2 A

Com cobre de 35 µm e elevação de 10 °C, a estimativa é **0,78144 mm** em uma camada externa e **2,0329 mm** em uma interna. O modelo supõe que pistas superficiais dissipam calor mais facilmente. Arredonde a largura para cima até uma grade de roteamento prática e confira os trechos mais estreitos no [visualizador Gerber](../gerber-viewer/).

## Fórmula e limites

O ajuste convencional da IPC-2221 é `I = k × ΔT^0.44 × A^0.725`. A corrente I é dada em amperes, ΔT em graus Celsius e a área da seção de cobre A em mil quadrados. O coeficiente k é 0,048 para camadas externas e 0,024 para internas. Para obter a largura, calcule a área e divida pela espessura do cobre em mil.

A calculadora sinaliza extrapolações acima de 400 mil de largura, 35 A externamente ou 17,5 A internamente, fora de 10–100 °C de elevação ou de 0,5–3 oz/ft² de cobre. Mesmo nesses intervalos, planos próximos, fluxo de ar, vias e construção da placa podem alterar a temperatura. Confira projetos críticos pela IPC-2152 e teste a placa real.

Esta estimativa térmica não define uma queda de tensão aceitável. Pistas longas podem precisar de mais cobre. Use a [lei de Ohm](../ohms-law-calculator/) para verificar a queda com uma resistência conhecida.

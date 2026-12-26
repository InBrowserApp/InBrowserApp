## Como calcular velocidades e avanços de fresagem

Comece com a velocidade de corte e o avanço por dente indicados pelo fabricante da ferramenta para o material e a operação. Informe o diâmetro efetivo de corte e o número de dentes que cortam por rotação. Para uma fresa de topo comum com quatro dentes, informe 4. Ao trocar de unidade, os valores são convertidos, permitindo usar uma tabela em polegadas numa fresadora CNC métrica.

### Da velocidade de corte à rotação do spindle

Em uma rotação, a aresta percorre uma distância de `π × diâmetro`. Para diâmetro em milímetros e velocidade de corte em m/min, use `RPM = 1000 × velocidade de corte / (π × diâmetro)`. Para polegadas e pés por minuto (SFM), substitua 1000 por 12.

O avanço por dente, muitas vezes chamado de chip load nas tabelas de ferramentas, é a distância que a fresa avança entre dentes sucessivos. Multiplique pelo número de dentes efetivos para obter o avanço por rotação e depois pela rotação do spindle para obter o avanço da mesa em mm/min ou polegadas por minuto (IPM).

### E se a máquina não alcançar o valor desejado?

Uma fresa de 10 mm a 120 m/min resulta em cerca de 3819,72 RPM. Arredondando para baixo para 3819 RPM, com quatro dentes e 0,05 mm por dente, obtém-se `3819 × 4 × 0,05 = 763,8 mm/min`.

Se o avanço for limitado a 600 mm/min, o spindle deve reduzir para `600 / (4 × 0,05) = 3000 RPM` para manter o mesmo avanço por dente. A velocidade de corte real cai para cerca de 94,25 m/min. Se o máximo do spindle for ainda menor, esse limite prevalece.

Verifique se a rotação resultante está acima do mínimo do spindle e se a velocidade de corte menor é adequada à ferramenta e à peça. O engajamento radial, o afinamento do cavaco, o balanço da ferramenta e a rigidez da máquina afetam o avanço por dente adequado. A calculadora não compensa esses fatores.

Para padrões circulares de furos, use a [calculadora de círculo de furação](/pt/tools/bolt-circle-calculator/) para obter as coordenadas dos centros. Você também pode [medir um desenho CAD](/pt/tools/cad-measurement/) antes de preparar o trabalho.

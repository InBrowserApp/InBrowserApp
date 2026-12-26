## Quanto plástico é extrudado por segundo?

Use a largura da linha definida no fatiador, que pode ser diferente do diâmetro do bico. Informe a altura da camada e a velocidade em mm/s ao imprimir uma linha. Desconsidere os deslocamentos sem extrusão. A vazão volumétrica em mm³/s mede o volume de plástico fundido extrudado por segundo. Com o multiplicador de extrusão em 100%, o fatiador usa o volume nominal. Mudar essa porcentagem altera a quantidade extrudada.

Para uma seção retangular, multiplique a largura pela altura e depois a área pela velocidade. Com 0,45 mm de largura, 0,2 mm de altura e 100 mm/s, a área é de 0,09 mm² e a vazão necessária é de 9 mm³/s.

## Qual velocidade o hotend permite?

Divida a vazão máxima medida pela área. Com as mesmas dimensões, 12 mm³/s permitem cerca de 133,33 mm/s. No modelo retangular, dobrar apenas a altura da camada reduz a velocidade à metade. Verifique separadamente as linhas de preenchimento mais largas e as primeiras camadas mais espessas.

O limite é um exemplo. Teste com o bico, o filamento e a temperatura de uso e deixe uma margem para manter a extrusão uniforme. A aceleração, o resfriamento e os trajetos curtos podem reduzir a velocidade real. Confira os trajetos do fatiador no [Visualizador de G-code](../gcode-viewer/) ou verifique a bobina com a [Calculadora de filamento restante](../remaining-filament-calculator/).

## Quando usar extremidades arredondadas

Alguns fatiadores representam a seção de uma linha pressionada contra a camada anterior como um retângulo com um semicírculo de cada lado. Para largura w e altura h, a área é `(w − h) × h + π × h² / 4`. No exemplo, a vazão fica em torno de 8,14 mm³/s. Escolha o modelo do seu fatiador. Um fio suspenso na impressão de uma ponte tem outro formato.

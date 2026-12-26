## Traçar um círculo de furação

O diâmetro do círculo de furação (PCD) é o diâmetro do círculo que passa pelos **centros** dos furos. O diâmetro externo de um flange pode ser muito maior. Informe o PCD e o número de furos igualmente espaçados e ajuste as coordenadas do centro à origem do desenho.

O primeiro ângulo é medido do eixo X positivo em direção ao eixo Y positivo. Use 0° para o furo à direita ou 90° para o superior. Alterar o sentido da numeração mantém o primeiro furo fixo. A tabela sempre mostra os ângulos no sentido anti-horário a partir do eixo X positivo.

## Encontrar o PCD a partir de furos adjacentes

Meça a distância reta entre dois centros vizinhos, e não o arco na borda. Para furos de mesmo diâmetro, meça entre as duas bordas externas ao longo da linha dos centros e subtraia um diâmetro de furo. Isso também funciona para uma quantidade ímpar de furos.

Para N furos, o passo angular é 360° / N. A distância entre centros adjacentes é PCD × sin(180° / N). Divida essa distância pelo mesmo seno para obter o PCD. Seis furos espaçados de 50 mm resultam em PCD de 100 mm e passo de 60°.

## Conferir as coordenadas antes da usinagem

Para o ângulo θ e o raio R = PCD / 2, some R × cos(θ) ao centro X e R × sin(θ) ao centro Y. No exemplo acima com centro em (0; 0), os dois primeiros furos a 0° e 60° ficam em (50; 0) e aproximadamente (25; 43,30127) mm.

Copie a tabela ou salve em CSV. Com o diâmetro do furo informado, o DXF contém apenas os círculos dos furos nas unidades escolhidas. Confira-o no [visualizador DXF](../dxf-viewer/) e verifique a escala, as distâncias às bordas e as folgas em relação ao desenho. A calculadora não dimensiona fixadores nem verifica a capacidade de carga. Use a [calculadora de círculo](../circle-calculator/) para calcular o perímetro e a área.

## Quantos impulsos de passo deslocam um eixo 1 mm?

Use o número de passos completos do motor, a definição de micropassos do controlador e a distância percorrida pelo carro numa volta do motor. Divida os impulsos por volta por essa distância para obter os **passos por milímetro**.

Um motor de 1,8° dá `360 / 1.8 = 200` passos completos por volta. Com micropassos de 1/16 de passo, o controlador envia `200 × 16 = 3200` impulsos por volta. Use a subdivisão configurada para a entrada de passos do controlador. A interpolação interna para uma resolução superior não altera este número.

## Correias dentadas e fusos de avanço

Num eixo de correia, multiplique a distância entre dentes pelo número de dentes da **polia motriz**. Com passo de 2 mm e 20 dentes, uma volta desloca a correia 40 mm. A definição é `3200 / 40 = 80` passos/mm. Um impulso representa um deslocamento nominal de 0,0125 mm ou 12,5 µm.

Num eixo de fuso, introduza diretamente o **avanço** se a especificação indicar o deslocamento por volta. Caso contrário, multiplique o passo da rosca pelo número de entradas. O passo é a distância axial entre filetes adjacentes. Conte as entradas independentes na extremidade do fuso. Um passo de 2 mm com quatro entradas dá `2 × 4 = 8 mm` por volta e `3200 / 8 = 400` passos/mm. Usar 2 mm como avanço produziria uma definição quatro vezes superior.

## Que valor deve ser introduzido no controlador?

O Marlin e o GRBL usam passos por milímetro para eixos lineares. O Klipper usa `rotation_distance` em milímetros e configura separadamente os passos do motor e os micropassos. Nos exemplos acima, a distância é 40 para a correia e 8 para o fuso. Alterar os micropassos muda o número de impulsos, mas não o deslocamento mecânico por volta.

Os cálculos pressupõem uma polia ou um fuso de acoplamento direto e o mesmo deslocamento do carro e da correia ou porca. Redutores e sistemas de polias móveis exigem as respetivas relações de transmissão reais. Folga, flexão e carga do motor podem limitar a precisão de posicionamento. Verifique a montagem com um movimento curto e lento onde o eixo tenha espaço. Para o avanço medido do filamento, use a [calculadora de calibração do extrusor](/pt/tools/extruder-calibration-calculator/).

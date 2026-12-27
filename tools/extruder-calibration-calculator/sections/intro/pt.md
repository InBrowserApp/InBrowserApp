## Como medir o avanço do filamento

Após trocar uma engrenagem de tração ou o extrusor, confira quanto filamento a impressora puxa ao solicitar um comprimento conhecido. Leia os E-steps por mm atuais no Marlin ou `rotation_distance` na configuração do extrusor do Klipper. Mantenha a relação de engrenagens e os micropassos inalterados durante o teste.

Siga o procedimento da impressora para avançar o filamento lentamente. Marque-o longe o suficiente da entrada do extrusor para que a marca continue visível. Meça da entrada até a marca antes e depois do avanço. Se já souber quanto filamento se moveu, selecione o comprimento real. Meça o filamento que entra e não o fio que sai do bico.

Por exemplo, solicite 100 mm. Se a marca passar de 120 mm para 24 mm, o avanço real é `120 − 24 = 96 mm`. Faltam 4 mm, ou 4% do solicitado.

## Por que Marlin e Klipper corrigem em sentidos opostos

- **Marlin** armazena o número de passos necessários por milímetro. Multiplique o valor atual pelo avanço solicitado dividido pelo real. Neste exemplo, `93 × 100 / 96 = 96.875` passos por mm.
- **Klipper** usa o deslocamento por rotação. Multiplique o valor atual pelo avanço real dividido pelo solicitado. Aqui, `22.68 × 96 / 100 = 21.7728`. Arredondado a três casas decimais, o novo valor é `21.773`.

A calculadora copia apenas o número com ponto decimal e nunca se conecta à impressora. Siga a documentação do firmware para aplicar a configuração e testar novamente. Consulte o [guia de distância de rotação do Klipper](https://www.klipper3d.org/Rotation_Distance.html).

## Quando repetir a medição

Se as leituras variarem, confira engrenagens patinando, resistência da bobina ou obstrução parcial antes de ajustar a calibração. Um avanço consistente ainda pode produzir impressões ruins se o multiplicador de fluxo do fatiador estiver errado ou o hotend não derreter filamento rápido o suficiente. Confira a [vazão volumétrica](/pt/tools/3d-printing-flow-rate-calculator/) separadamente. Para planejar a próxima impressão, [estime o filamento restante](/pt/tools/remaining-filament-calculator/).

## Exporte dados de treino TCX para o Excel

Abra uma atividade ou percurso `.tcx` em UTF-8, confira a prévia e baixe um CSV em UTF-8. Cada ponto de trajeto vira uma linha na ordem do arquivo. Use os números de volta e trajeto para agrupar amostras. Os horários mantêm os deslocamentos de fuso horário originais. Os intervalos de gravação podem variar, portanto use a coluna de tempo nos gráficos.

## Como ler as medições

Aparecem apenas colunas com dados. Por exemplo, uma pedalada em ambiente fechado pode ter `heart_rate_bpm` e `power_w` sem percurso. Uma célula vazia indica uma leitura ausente ou inválida. Um valor registrado de 0 W permanece zero. Distância e altitude são medidas em metros e velocidade em metros por segundo.

Velocidade, potência e cadência de corrida vêm das extensões Garmin TPX. O CSV separa a cadência de corrida da cadência de ciclismo e mantém a contagem original por minuto. Alguns dispositivos contam passadas, então um valor de 85 pode corresponder a 170 passos por minuto.

## O que permanece privado?

O processamento ocorre no navegador. As coordenadas GPS ficam desativadas por padrão. O CSV usa cabeçalhos em inglês e pontos decimais e omite nomes, notas e resumos de voltas. Horários e leituras dos sensores ainda podem identificar um treino. Para examinar um percurso, abra o [visualizador TCX](../tcx-viewer/). Para um arquivo FIT, use [FIT para CSV](../fit-to-csv-converter/).

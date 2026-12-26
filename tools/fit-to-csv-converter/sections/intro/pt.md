## Exporte amostras de treino de um arquivo FIT

Abra uma atividade ou percurso `.fit` de um relógio Garmin, ciclocomputador ou aplicativo de treino. Confira a prévia e baixe um CSV UTF-8 para Excel ou outra planilha. O processamento permanece no navegador. As coordenadas GPS vêm desativadas por padrão. Mesmo sem elas, horários e leituras de sensores podem ser pessoais.

## Como ler o CSV

Cada registro FIT torna-se uma linha na ordem original. Os intervalos de gravação podem variar. Use os horários UTC para representar o treino ao longo do tempo. Horários relativos não se tornam datas de calendário. Se o arquivo contiver vários arquivos FIT unidos, o número do arquivo identifica cada parte.

As colunas aparecem apenas quando há dados. Células vazias indicam medição ausente. Por exemplo, uma sessão de ciclismo indoor pode ter `power_w` e `heart_rate_bpm` sem trajeto GPS. Uma leitura de 0 W permanece zero. A velocidade está em metros por segundo, e distância e altitude em metros. Velocidade e altitude aprimoradas têm prioridade sobre os campos padrão.

## O que a exportação deixa de fora

O CSV usa nomes de colunas estáveis em inglês e pontos decimais. Ele cobre campos comuns de registro e omite resumos de voltas, eventos e campos personalizados de desenvolvedor. A cadência está em ciclos por minuto conforme registrada e pode diferir dos passos por minuto de um aplicativo de corrida. Para examinar a rota ou baixar GPX, abra o [visualizador FIT](../fit-viewer/). Para um trajeto GPX, use [GPX para CSV](../gpx-to-csv-converter/).

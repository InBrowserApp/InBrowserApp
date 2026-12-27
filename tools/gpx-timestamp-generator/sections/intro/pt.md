## Como adicionar horários a uma trilha GPX

Uma trilha desenhada em um editor de mapas pode ter posições sem horários. Para visualizar uma viagem em um aplicativo de reprodução, abra o GPX, defina o início em UTC e insira uma velocidade média ou duração total. Confira a chegada estimada e baixe o novo arquivo. Os horários são uma simulação e não recuperam uma viagem registrada.

Por exemplo, uma trilha de 6 km a 12 km/h leva 30 minutos. Com início às 09:00 UTC, um ponto a 2 km é alcançado às 09:10 e a chegada ocorre às 09:30. Inserir 30 minutos produz os mesmos horários.

## Como os horários são distribuídos?

Cada ponto recebe uma parcela do tempo decorrido proporcional à distância percorrida até ele. A distância segue o arco de círculo máximo entre pontos consecutivos, ignorando a elevação. Pontos próximos recebem intervalos menores. Posições duplicadas podem compartilhar um horário e os tempos são arredondados a milissegundos.

Trilhas e segmentos seguem a ordem do arquivo. Um novo segmento começa quando o anterior termina, sem distância adicionada entre eles. A estimativa não inclui paradas nem mudanças de velocidade.

## O que muda no arquivo?

O download adiciona ou substitui o horário de cada ponto da trilha (`trkpt`). Ele preserva elevações, extensões, rotas e pontos de passagem. O original fica no dispositivo. A cópia ainda contém dados de localização. Para remover trechos privados, use o [recortador de trilhas GPX](../gpx-track-trimmer/).

Se a trilha já tem intervalos precisos, mas o relógio estava errado, use o [ajustador de horários GPX](../gpx-time-shifter/) para preservá-los.

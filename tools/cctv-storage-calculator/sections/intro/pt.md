## Quanto espaço suas câmeras precisam?

Use a taxa média de bits do fluxo que o NVR ou DVR realmente grava, incluindo áudio se ativado. Resolução e taxa de quadros sozinhas não preveem a taxa de bits. Para câmeras com o mesmo horário e taxas diferentes, some as taxas e divida pelo número de câmeras.

Informe os dias de retenção desejados. Se já tem um gravador, informe o espaço disponível para vídeos após formatação, RAID e reservas para ver quanto tempo passa até os clipes antigos serem sobrescritos.

## Exemplo com quatro câmeras

Quatro câmeras a 4 Mbps cada produzem 16 Mbps no total. Divida por oito para converter bits em bytes. A 2 MB por segundo durante 86.400 segundos, um dia usa **172,8 GB**. As unidades são decimais: 1 TB equivale a 1.000 GB.

`GB/dia = câmeras × Mbps × horas × 3.600 ÷ 8.000`

Para 30 dias contínuos, reserve **5,184 TB** antes da sobrecarga. Com 6 TB utilizáveis, 6.000 GB divididos por 172,8 GB por dia resultam em cerca de **34,72 dias**.

## O que muda na gravação por movimento?

Se os eventos cobrem um quarto do dia, informe 6 horas. As mesmas câmeras usariam 1,296 TB em 30 dias. Inclua os segundos gravados antes e depois de cada acionamento. Verifique vários dias movimentados: movimento, ruído noturno e taxa variável podem aumentar o consumo.

Use o [visualizador de informações de mídia](/pt/tools/media-info-viewer/) para verificar a taxa de uma amostra ou a [calculadora de taxa de bits de vídeo](/pt/tools/video-bitrate-calculator/) para estimar o tamanho de um clipe.

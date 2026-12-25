## Qual bitrate de vídeo cabe em um limite de tamanho?

Escolha **Bitrate de vídeo**, informe a duração e o tamanho alvo e defina o bitrate combinado de todas as faixas de áudio. Copie o resultado em kbps para o ajuste de bitrate médio do codificador. Para vídeo sem som, informe 0 no áudio.

Um vídeo de 10 minutos tem 600 segundos. Um alvo de 150 MB permite 2000 kbps no total. Com 128 kbps de áudio, restam **1872 kbps** para vídeo.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

A calculadora arredonda o bitrate disponível para baixo em kbps inteiros. Um byte contém oito bits. As unidades são decimais: 1 MB equivale a 8000 kilobits, 1 GB a 1000 MB e 1 Mbps a 1000 kbps.

## Estimar o tamanho antes de gravar

Escolha **Tamanho do arquivo** e informe os bitrates médios de vídeo e áudio. Para uma hora com 8 Mbps de vídeo e 128 kbps de áudio, o tamanho estimado é **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Use taxas médias para vídeo de bitrate variável. A taxa máxima ou a resolução sozinha não prevê o tamanho final. Metadados do contêiner, legendas e variações do codificador podem ultrapassar o limite. Deixe uma margem e confira o arquivo final.

Para examinar uma gravação existente, use [Visualizador de informações de mídia](/pt/tools/media-info-viewer/). Para reduzir um arquivo pronto, use [Comprimir vídeo](/pt/tools/video-compressor/).

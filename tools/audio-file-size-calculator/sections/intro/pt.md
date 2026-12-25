## Quanto espaço ocupa uma hora de áudio?

Uma hora de PCM estéreo a 48 kHz e 24 bits ocupa **1036,8 MB** de dados de áudio. Com taxa de bits total de 128 kbps, uma hora de MP3 ocupa cerca de **57,6 MB**. Para planejar uma sessão, selecione **Tempo de gravação** e informe o espaço livre no gravador ou cartão de memória.

## Como calcular o tamanho de um arquivo WAV

Para PCM não comprimido, multiplique as amostras por segundo pelos bits armazenados por amostra e pelo número de canais. Multiplique pela duração em segundos e divida por oito para converter bits em bytes.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bytes

Conte todos os canais gravados. Quatro microfones mono e uma mixagem estéreo separada somam seis canais. Se o gravador armazena 24 bits válidos em um contêiner de 32 bits, escolha 32. Se já tiver um arquivo de exemplo, confira a codificação no [visualizador de informações de mídia](/pt/tools/media-info-viewer/).

## Por quanto tempo posso gravar?

Divida os bytes disponíveis pelos bytes por segundo. Um GB decimal equivale a 1000 MB, enquanto um GiB equivale a 1024 MiB. Um MiB contém 1048576 bytes. A 128 kbps, 1 GB permite cerca de **17 horas e 21 minutos** de gravação, sem contar dados adicionais. Confira os limites de tamanho de arquivo e de sessão do gravador e reserve espaço para metadados.

Para MP3, AAC ou Opus, use a taxa de bits total de todos os canais. Com taxa variável, a média depende do áudio. O FLAC também varia conforme o conteúdo. Use a média de uma gravação semelhante para estimar o tamanho.

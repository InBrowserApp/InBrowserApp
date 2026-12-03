## Como dividir um álbum FLAC ou WAV com um ficheiro CUE

1. Escolha ou largue aqui o álbum completo e o ficheiro `.cue` correspondente. Pode adicioná-los em conjunto ou um de cada vez.
2. Confira os títulos, os tempos de início e as durações na lista de faixas. Se os tempos parecerem incorretos, use o ficheiro CUE que acompanhava o álbum.
3. Selecione **Dividir em faixas**. Transfira qualquer faixa separadamente ou selecione **Transferir tudo em ZIP** para guardar o conjunto completo.

Os álbuns em FLAC geram faixas em FLAC e os álbuns em WAV PCM geram faixas em WAV. A ferramenta suporta áudio de 16 e 24 bits e preserva as amostras, a frequência de amostragem e os canais. Os nomes dos ficheiros incluem o número e o título da faixa. As etiquetas dos ficheiros de saída incluem o título, o artista, o álbum e o número da faixa quando disponíveis. Os ficheiros são processados no seu dispositivo.

## Como o ficheiro CUE define os limites das faixas

Um ficheiro CUE é um ficheiro de texto que lista as faixas incluídas numa única gravação. Cada posição `INDEX 01` indica o início de uma faixa em minutos, segundos e frames de CD. Por exemplo, `03:12:37` significa 3 minutos, 12 segundos e 37/75 de segundo. A ferramenta usa essas posições para cortar o áudio nas amostras correspondentes.

O áudio desde a posição `INDEX 00` até à posição `INDEX 01` seguinte fica na faixa anterior. Qualquer áudio antes do início da primeira faixa fica na faixa 1, preservando a gravação completa. Se o CUE indicar vários ficheiros, use um ficheiro CUE correspondente ao ficheiro de áudio do álbum que pretende dividir.

## Porque é que alguns títulos aparecem com caracteres estranhos?

Os ficheiros CUE mais antigos podem usar uma codificação de texto regional. Se a opção **Codificação de texto do CUE** aparecer, escolha a codificação que apresenta os títulos corretamente antes de dividir o álbum. Também pode guardar o ficheiro CUE em UTF-8 num editor de texto e abri-lo novamente.

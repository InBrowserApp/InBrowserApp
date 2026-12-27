## Quantos milissegundos dura uma amostra de áudio?

A 48 kHz, uma amostra dura cerca de 0,020833 ms. A 44,1 kHz, dura cerca de 0,022676 ms. Use a taxa de amostragem do projeto em hertz, como `48000`. Em estéreo, conte quadros de amostras. As amostras esquerda e direita no mesmo instante contam como um quadro.

Para converter amostras em milissegundos, multiplique a quantidade por 1.000 e divida pela taxa. Se um plug-in informar atraso de 480 amostras a 48 kHz, o atraso é `480 × 1000 / 48000 = 10 ms`. Confira se o software já compensa esse atraso antes de mover um clipe.

## Converter milissegundos em amostras

Multiplique o tempo em milissegundos pela taxa e divida por 1.000. Para uma edição de 5 ms a 44,1 kHz, o resultado é `5 × 44100 / 1000 = 220.5` amostras. Um editor que move clipes em amostras inteiras precisa de um valor arredondado. O conversor arredonda o caso intermediário para cima, para 221 amostras, cerca de 5,011338 ms.

Para um delay baseado no andamento, use primeiro a [calculadora de BPM para milissegundos](/pt/tools/bpm-to-ms-calculator/) e informe a duração aqui.

## Quanta latência um buffer de áudio adiciona?

Um buffer de 256 amostras a 48 kHz contém cerca de 5,333 ms de áudio. Reduzir o tamanho do buffer pela metade reduz esse tempo pela metade e dá menos tempo ao computador para processar cada bloco. Se ouvir estalos ou interrupções, tente um buffer maior.

A tabela mostra um buffer. Gravação e monitoramento podem envolver buffers de entrada e saída, conversores, drivers e plug-ins. Para descobrir a latência real de ida e volta, meça uma gravação em loopback. Para espaço de gravação use a [calculadora de tamanho de arquivo de áudio](/pt/tools/audio-file-size-calculator/).

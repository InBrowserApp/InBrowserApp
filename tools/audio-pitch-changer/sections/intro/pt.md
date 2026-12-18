## Como mudar a tonalidade de uma música

Escolha uma base instrumental ou teste o som de três notas. Defina **Alteração de altura (semitons)** e selecione **Alterar altura**. Use os dois reprodutores para comparar as gravações. Se as notas mais agudas forem difíceis de cantar, comece com −2 para baixar a música em um tom inteiro.

Cada passo é um semitom. De dó para ré são necessários +2, e de dó para si descendente, −1. Uma alteração de +12 sobe cada nota em uma oitava. O som de referência mostra como uma nota de 440 Hz mudaria com a configuração escolhida. Ele não mede a tonalidade do arquivo.

## O andamento permanece igual?

A ferramenta multiplica as frequências por `2^(n/12)`, em que `n` é a alteração em semitons. Em −12, um som de 440 Hz passa a 220 Hz. A ferramenta compensa a mudança de velocidade alongando ou comprimindo o áudio no tempo. A batida mantém aproximadamente o andamento original e a duração pode variar um pouco.

O efeito se aplica à mixagem inteira, incluindo voz e bateria. Alterações grandes podem mudar o caráter de uma voz ou suavizar ataques bruscos. Para praticar mais devagar na altura original, use o [alterador de velocidade de áudio](/pt/tools/audio-speed-changer/).

## O que posso baixar?

O navegador processa localmente a primeira faixa de áudio e exporta um WAV PCM de 48 kHz e 16 bits com até dois canais. A saída é limitada a 10 minutos. Para uma música mais longa, [corte primeiro o trecho necessário](/pt/tools/audio-trimmer-merger/). Se tiver um arquivo MIDI, use o [transpositor MIDI](/pt/tools/midi-transposer/) para alterar as notas diretamente.

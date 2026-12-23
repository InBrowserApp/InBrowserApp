## Como aumentar ou diminuir o volume de um áudio

Escolha uma gravação ou experimente o exemplo. Mova o controle ou escolha um ganho em decibéis e aplique a alteração. Compare as duas versões no mesmo volume de reprodução antes de baixar. Comece com caixas de som ou fones em volume baixo.

Para uma mensagem de voz baixa, experimente **+6 dB**. Para abaixar a música de fundo sob a fala, tente **−6 dB**. Essas alterações aproximadamente dobram ou reduzem pela metade a amplitude do sinal, não a intensidade percebida. O mesmo ganho é aplicado aos dois canais estéreo e a qualquer ruído de fundo.

## Por que o aumento foi limitado?

A ferramenta verifica a amostra de maior valor absoluto nos dois canais. Se o pico estiver em −3 dBFS e você pedir +6 dB, apenas **+3 dB** poderão ser aplicados antes de atingir o nível digital máximo. Isso evita clipping das amostras. Não corrige distorção existente nem mede picos entre amostras.

Para uma intensidade percebida consistente entre gravações, use o [normalizador de loudness](/pt/tools/audio-loudness-normalizer/). Para ajustar graves ou agudos separadamente, use o [equalizador de áudio](/pt/tools/audio-equalizer/).

## Quais formatos posso usar?

As entradas comuns incluem MP3, WAV, FLAC, M4A e OGG, dependendo do navegador. O processamento permanece no dispositivo. O download é um WAV de 16 bits a 48 kHz com a disposição mono ou estéreo original. Ele pode ser maior que uma fonte compactada. Para gravações mais longas, [recorte o áudio](/pt/tools/audio-trimmer-merger/) para cinco minutos ou menos primeiro.

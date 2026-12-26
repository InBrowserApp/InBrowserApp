## Como recortar legendas para um trecho de vídeo

Ao cortar um trecho curto de uma gravação mais longa, o arquivo de legendas original ainda usa a linha do tempo da gravação inteira. Escolha o arquivo SRT ou WebVTT e insira os mesmos tempos de início e fim usados no editor de vídeo. Para o fim, use a posição na linha do tempo original, não a duração do trecho. Deixe o fim em branco para manter tudo após o início.

Confira os novos tempos e baixe o arquivo. Para reprodutores que encontram legendas pelo nome, coloque os arquivos de vídeo e legenda na mesma pasta com nomes correspondentes, como `demo.mp4` e `demo.srt`.

## O que acontece nos pontos de corte?

Em um trecho de **01:30 a 02:00**, uma legenda de 01:32–01:35 aparece em 00:02–00:05. Os dois segundos sem legendas no início são preservados. Os tempos também aceitam segundos e até três casas decimais: 90.5 e 01:30.500 indicam o mesmo instante.

Uma legenda de 01:29 a 01:31 é mantida de 00:00 a 00:01. Legendas que terminam exatamente em 01:30 ou começam exatamente em 02:00 são excluídas. O texto completo de uma legenda que atravessa um corte é mantido. Confira essas palavras com o áudio.

## Formatos de arquivo e temporização

O download usa UTF-8 e o formato original das legendas. As entradas SRT são renumeradas a partir de 1. Arquivos WebVTT independentes mantêm os identificadores e o posicionamento das entradas. Segmentos de streaming com X-TIMESTAMP-MAP precisam primeiro de uma linha do tempo independente.

Use [Recortar vídeo](/pt/tools/video-trimmer/) para cortar o vídeo. Se as legendas perderem a sincronia gradualmente durante a reprodução, use [Sincronizar legendas](/pt/tools/subtitle-drift-fixer/) para corrigir o desvio.

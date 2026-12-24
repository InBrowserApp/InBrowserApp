## Como reproduzir um vídeo ao contrário

Escolha ou solte um arquivo curto MP4, MOV, WebM ou MKV. A primeira prévia reproduz o clipe original. Deixe a opção de áudio desativada para um vídeo sem som ou selecione **Inverter áudio também** para reproduzir a trilha principal ao contrário. Escolha **Inverter vídeo**, confira o resultado e baixe o MP4.

Inverter muda a ordem dos quadros. Não espelha a imagem. Por exemplo, uma bola caindo na água parece saltar para fora. Para um ciclo de ida e volta, use [unir vídeos](/pt/tools/video-merger/) para juntar o original e o clipe invertido.

## Por que há um limite de 15 segundos?

O navegador mantém os quadros decodificados na memória para lê-los em ordem inversa. Escolha um arquivo de até 100 MiB e 15 segundos. Para gravações mais longas, isole primeiro a ação com o [cortador de vídeo](/pt/tools/video-trimmer/). Se o dispositivo estiver com pouca memória, tente um clipe menor.

## Qualidade e som da saída

A ferramenta recodifica o vídeo em H.264 a 24 quadros por segundo e reduz o lado maior para 960 pixels se necessário. A duração pode variar ligeiramente conforme o tempo dos quadros. Com áudio ativado, a faixa principal é invertida e salva em AAC. Clipe sem áudio permanece silencioso. Faixas extras e legendas são omitidas.

O processamento ocorre no dispositivo. O navegador carrega o mecanismo de processamento no primeiro uso. Extensões sozinhas não garantem suporte ao codec. Se o navegador não conseguir visualizar o original, você ainda pode tentar exportar.

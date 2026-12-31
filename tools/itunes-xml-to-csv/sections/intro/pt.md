## Como exportar uma biblioteca ou playlist em XML

No app Música do Mac, escolha **Arquivo → Biblioteca → Exportar Biblioteca**. Para exportar apenas uma playlist, selecione-a, escolha **Arquivo → Biblioteca → Exportar Playlist** e selecione o formato XML. Você também pode abrir um backup antigo do arquivo iTunes Music Library.xml. Se tiver um banco de dados .itl do iTunes ou um pacote .musiclibrary, exporte-o primeiro em XML.

Escolha o arquivo XML, confira as músicas na prévia e baixe o CSV. Você não precisa iniciar sessão nem ter os arquivos de áudio. Para playlists M3U ou M3U8, use o [conversor de M3U para CSV](../m3u-to-csv-converter/).

## Por que o número de linhas pode variar?

Ao selecionar todas as músicas, você obtém uma linha por entrada do dicionário Tracks, na ordem do XML. Se escolher uma playlist, as linhas seguem a ordem dos IDs das músicas na lista. Por exemplo, os IDs 42, 7 e 42 geram três linhas, embora haja apenas duas músicas diferentes. O conversor conta e ignora as referências a músicas ausentes. Para playlists inteligentes, ele usa os itens salvos no arquivo exportado sem aplicar as regras novamente.

## Como ler o CSV no Excel

Ordene pelo número de reproduções para encontrar as músicas que você mais ouve ou pela data de inclusão para ver as mais recentes na biblioteca. Um campo vazio indica que o dado não foi exportado. Uma avaliação de 80 na escala de 0–100 equivale a quatro de cinco estrelas. A duração é expressa em milissegundos, então 180000 equivale a três minutos.

Importe o CSV em UTF-8 com a vírgula como separador e trate os IDs como texto. Um apóstrofo protege as células que parecem fórmulas. Os caminhos locais são omitidos, mas seu histórico de reprodução pode revelar informações pessoais. Revise o arquivo antes de compartilhá-lo ou [converta o CSV em uma pasta de trabalho do Excel](../csv-to-xlsx-converter/).

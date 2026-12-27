## Como obter seu histórico de audição do Spotify

Na sua conta do Spotify, abra as configurações de privacidade e solicite o download dos dados. Os dados da conta incluem o histórico de streaming recente. Escolha o histórico completo de streaming para anos anteriores. Quando o download estiver pronto, abra o ZIP aqui ou selecione os arquivos JSON de música juntos. Nomes comuns incluem `StreamingHistory_music_0.json` e `Streaming_History_Audio_2023-2024_0.json`.

Use uma exportação por vez. Downloads com períodos sobrepostos podem contar a mesma reprodução duas vezes. Os arquivos podem conter endereços IP e informações do dispositivo. Esta ferramenta os lê no navegador sem se conectar à sua conta.

## Explore suas audições ano a ano

Escolha um ano para ver os totais mensais e até dez artistas e dez músicas classificados por tempo de audição. Selecione todos os anos para comparar os totais anuais. Copie um resumo do período selecionado para salvá-lo fora do navegador.

O tempo vem de `msPlayed` ou `ms_played`. Ouvir uma música por 90 segundos e depois por 30 segundos soma duas reproduções e dois minutos. As músicas são agrupadas por artista e título, então gravações com os mesmos créditos e título compartilham uma entrada.

## Por que os totais podem diferir do Spotify Wrapped

Cada reprodução com duração positiva conta, inclusive uma música pulada após alguns segundos. Toda a duração é atribuída ao mês em que a reprodução terminou em UTC. Uma música que termina logo após a meia-noite de 1º de janeiro em UTC conta para o novo ano. O Wrapped pode usar outro período e outras regras de contagem.

O relatório exclui episódios de podcast, audiolivros e registros sem data válida, duração positiva, artista ou título. Para uma planilha com cada registro em uma linha, abra um arquivo de histórico no [conversor de JSON para CSV](../json-to-csv-converter/). Para examinar uma playlist salva, use o [conversor de M3U para CSV](../m3u-to-csv-converter/).

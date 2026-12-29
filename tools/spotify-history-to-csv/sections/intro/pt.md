## Como exportar o histórico de reprodução do Spotify para o Excel

Solicite seus dados nas configurações de privacidade da sua conta do Spotify. Os dados da conta incluem o histórico de reprodução recente. Para reproduções mais antigas, solicite o histórico de reprodução estendido. Abra aqui o ZIP baixado ou selecione juntos os arquivos JSON do histórico. Procure nomes como `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` e `Streaming_History_Audio_2023-2024_0.json`.

Baixe o CSV e abra-o no Excel ou no Google Sheets. Se tudo aparecer em uma coluna, importe-o como UTF-8 usando vírgula como delimitador. Cada reprodução recebe uma linha, incluindo repetições e reproduções de zero milissegundo. Use uma exportação por vez para evitar a contagem dupla de downloads sobrepostos.

## O que significa uma linha?

A data e a hora indicam quando a reprodução terminou em UTC, com precisão de minutos na exportação padrão. A duração mostra quanto tempo você ouviu, independentemente da duração total da faixa. Por exemplo, `90000` milissegundos equivalem a 90 segundos. Para comparar artistas, filtre a coluna `type` pelo valor `track` para excluir os podcasts. Em uma tabela dinâmica, agrupe por `artist_or_show`, some os valores de `ms_played` e divida por `3600000` para obter as horas.

## Campos vazios e privacidade

A célula fica em branco se o dado estiver ausente ou em formato inválido. Registros sem horário de término válido ou sem um número inteiro não negativo de milissegundos são ignorados. O CSV omite campos de conta, endereço IP, dispositivo e localização. Ele ainda revela hábitos de escuta, portanto revise-o antes de compartilhar. Um apóstrofo protege texto que uma planilha poderia interpretar como fórmula.

Para classificações e totais mensais, use [Estatísticas de audição do Spotify](../spotify-listening-stats/). Para salvar uma pasta de trabalho do Excel, use [Conversor de CSV / TSV para XLSX](../csv-to-xlsx-converter/).

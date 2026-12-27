## Exporte o histórico do YouTube para o Excel

No Google Takeout, selecione YouTube e YouTube Music e inclua o histórico. Escolha JSON se quiser horários mais fáceis de ordenar. Baixe e descompacte o arquivo. Na pasta do histórico, escolha `watch-history.json` ou `watch-history.html`. O nome pode estar traduzido. Use o histórico de exibição, não o de pesquisa.

Confira a prévia e baixe o CSV. Importe-o no Excel como UTF-8 com vírgula como delimitador. Defina as colunas de ID e horário como texto para preservar os valores originais. Para uma pasta de trabalho do Excel, use [CSV para XLSX](../csv-to-xlsx-converter/).

## O que cada linha representa?

Cada entrada com um link de vídeo do YouTube reconhecido gera uma linha na ordem do arquivo. Se você assistiu a um vídeo três vezes, recebe três linhas. Agrupe por `video_id` para contar visualizações repetidas ou por `channel` para ver os canais mais frequentes. Uma entrada não informa por quanto tempo você assistiu.

- `watched_at` mantém o horário exportado. JSON geralmente inclui um horário UTC. HTML pode mostrar data local e fuso horário.
- `video` mantém o título vinculado no HTML ou o texto da atividade registrado no JSON, que pode incluir uma palavra como “Assistido”. `video_url` preserva o link.
- `channel` e `channel_url` ficam vazios quando ausentes. Entradas sem link de vídeo utilizável, incluindo alguns vídeos removidos, são ignoradas.

## Antes de compartilhar o CSV

O conversor funciona localmente e nunca abre links. Ele acrescenta um apóstrofo antes de possíveis fórmulas de planilha (`video_id = '-abcdefghij`). Títulos e links ainda podem revelar interesses privados. Revise o arquivo no [editor CSV](../csv-editor/) antes de compartilhar.

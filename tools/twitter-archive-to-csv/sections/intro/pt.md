## Como exportar seus posts do X para CSV

Solicite uma cópia dos seus dados nas configurações da conta do X (antigo Twitter). Quando o download estiver pronto, extraia o ZIP no dispositivo e abra a pasta `data`. Escolha `tweets.js` ou o antigo `tweet.js`. Se também houver arquivos como `tweets-part1.js`, selecione-os juntos.

Visualize até dez posts e baixe o CSV completo. Apenas os arquivos de posts selecionados são lidos. O conversor não precisa da sua senha, mensagens diretas ou pasta de mídia. Ele lê o JSON na atribuição do arquivo sem executar o JavaScript.

## O que cada linha contém?

Cada post legível vira uma linha. As primeiras colunas mostram horário UTC, texto arquivado, curtidas e reposts. Por exemplo, dois arquivos com 80 e 20 posts válidos produzem **100 linhas** além do cabeçalho. As linhas seguem a ordem de seleção dos arquivos e depois a ordem do arquivo. Posts repetidos são mantidos.

O CSV também inclui ID e link do post, idioma, detalhes de resposta, hashtags e links expandidos quando disponíveis. As contagens refletem a data da exportação. Links curtos no texto permanecem como arquivados. Arquivos de mídia e arquivos separados de posts longos são excluídos. Entradas sem ID ou campo de texto utilizável são contadas como omitidas.

## Como preservar IDs longos no Excel

Importe o arquivo UTF-8 como dados separados por vírgula. Defina as colunas de ID de post e resposta como **Texto** antes de carregar. Abrir o arquivo diretamente pode arredondar números longos. Campos que possam iniciar uma fórmula de planilha podem receber um apóstrofo de proteção.

Use o [editor CSV](../csv-editor/) para filtrar linhas ou o [redator de colunas CSV](../csv-column-redactor/) para remover colunas confidenciais antes de compartilhar. Confira também dados pessoais no texto dos posts.

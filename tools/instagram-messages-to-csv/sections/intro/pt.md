## Como exportar mensagens do Instagram para CSV

Na Central de Contas, abra **Suas informações e permissões** e solicite uma exportação para seu dispositivo do perfil do Instagram desejado. Selecione mensagens, confira o intervalo de datas e escolha **JSON**. Um download HTML não pode ser convertido aqui.

Abra o ZIP ou extraia-o e selecione juntos os arquivos numerados de uma conversa. Procure um caminho como `messages/inbox/alex_123/message_1.json`. Inclua `message_2.json` e partes posteriores, se houver. Evite exportações sobrepostas, pois mensagens duplicadas são mantidas.

## O que cada linha contém?

Cada mensagem vira uma linha. Por exemplo, `timestamp_ms` de `1704067200000` vira `2024-01-01T00:00:00.000Z`. Ordene a coluna UTC para ler em ordem cronológica. Filtre por conversa ou arquivo de origem para separar conversas com o mesmo título.

Uma foto pode ter uma mensagem vazia e um caminho na coluna de mídia. Links compartilhados e caminhos de mídia permanecem como texto. Guarde o arquivo original para acessar os arquivos em si. Registros sem remetente ou horário utilizável são contados separadamente. O conversor não recupera mensagens excluídas.

## Confira a prévia antes de compartilhar

Algumas exportações armazenam bytes UTF-8 como caracteres Latin-1. Se aparecer `cafÃ©` em vez de `café`, ative a correção de texto. Deixe-a desativada para preservar as strings originais. O CSV UTF-8 coloca campos entre aspas e adiciona um apóstrofo antes de possíveis fórmulas de planilha.

A conversão ocorre localmente. Remova dados privados com o [redator de colunas CSV](../csv-column-redactor/) antes de compartilhar. Para comparar contas que você segue, use o [verificador de seguidores do Instagram](../instagram-followers-checker/).

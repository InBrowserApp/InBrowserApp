## Quais mensagens do Discord posso exportar?

Seu [pacote de dados do Discord](https://support.discord.com/hc/pt-br/articles/360004957991) inclui as mensagens que **você enviou** em conversas diretas, grupos e canais de servidores. Solicite as mensagens em Configurações do usuário → Dados e privacidade. O pacote não inclui respostas de outras pessoas nem mensagens que você apagou, portanto não permite reconstruir uma conversa inteira.

## Combinar canais ou exportar apenas um

Abra o ZIP para juntar as pastas dos canais. A ferramenta lê apenas os arquivos JSON de mensagens. Para um único canal, extraia o arquivo `messages.json` dele e abra esse arquivo separadamente. Os pacotes antigos com `messages.csv` já contêm arquivos CSV e ficam fora da conversão.

Limites: 512 MiB por ZIP ou no total, 32 MiB por arquivo de mensagens e 500.000 mensagens.

Cada linha preserva a data e a hora originais, o ID da mensagem, o texto e os links dos anexos. Para uma mensagem em `Messages/c123456789012345678/messages.json`, a coluna `channel_id` recebe `123456789012345678`. Ao abrir apenas o JSON, falta o nome da pasta e essa coluna fica vazia. Os links podem expirar. O CSV os inclui sem baixar os anexos.

## Preservar IDs longos no Excel

Use **Dados → Do Texto/CSV** e defina as duas colunas de ID como **Texto** antes de carregar. Ao abrir o CSV diretamente, o Excel pode arredondar IDs com mais de 15 dígitos. O arquivo UTF-8 usa vírgulas como separadores e aspas para manter as quebras de linha. Um apóstrofo inicial protege células que poderiam ser interpretadas como fórmulas.

Filtre por canal no [editor de CSV](../csv-editor/). Antes de compartilhar um trecho, verifique se o texto contém informações privadas e [remova colunas sensíveis](../csv-column-redactor/), como a de links dos anexos.

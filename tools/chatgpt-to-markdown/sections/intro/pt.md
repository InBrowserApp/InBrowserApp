## Como converter o histórico do ChatGPT em Markdown

Peça uma exportação de dados no ChatGPT em **Configurações → Controles de dados → Exportar dados**. Baixe o arquivo pelo link no e-mail quando estiver pronto. Abra o ZIP aqui ou extraia-o e selecione `conversations.json`. Se a exportação estiver dividida em arquivos como `conversations-000.json` e `conversations-001.json`, selecione os arquivos JSON em conjunto.

Pesquise uma conversa pelo título. Copie o Markdown ou salve um arquivo **.md** individual. O ZIP baixado inclui **todas as conversas legíveis** dos arquivos abertos, mesmo com uma pesquisa ativa. Cada nota tem um número no nome do arquivo para manter separadas as conversas com o mesmo título.

## Conteúdo das notas

Cada nota começa com o título da conversa, seguido de títulos para as suas mensagens e as respostas do ChatGPT. As listas, links e blocos de código delimitados em Markdown no texto são preservados. A prévia mostra texto simples para que links e imagens incorporadas não sejam carregadas aqui. Revise o conteúdo sensível e os links externos antes de abrir a nota em outro aplicativo ou compartilhá-la.

Editar uma pergunta ou regenerar uma resposta pode criar vários ramos. Por exemplo, se pediu duas versões de um itinerário, a nota segue o ramo selecionado na exportação. Não combina as duas versões. Se faltar a mensagem ativa, o conversor aceita um único percurso inequívoco. Cadeias quebradas, conversas ambíguas e conversas sem texto visível são contadas como ignoradas.

## Limites da exportação

O conversor lê o texto do usuário e do assistente. Omite mensagens ocultas, chamadas de ferramentas, anexos e dados de imagens. Alguns marcadores de citação do ChatGPT podem permanecer como texto. Guarde o arquivo original se precisar dos arquivos ou de respostas alternativas.

Cada arquivo JSON pode ter até 64 MiB, com 256 MiB de JSON de conversas e 10 000 conversas por conjunto. Para um ZIP que contém outro ZIP, use primeiro o [visualizador de arquivos](../archive-viewer/) para localizar os arquivos de conversas. Para imprimir uma nota salva, abra-a no [conversor de Markdown para PDF](../markdown-to-pdf-converter/).

## Como converter uma exportação do DeepSeek para Markdown

Abra o ZIP que você recebeu ao exportar seus dados do DeepSeek. Você também pode abrir um arquivo JSON por vez. Nas exportações mais recentes, escolha uma conversa em `chat_sessions`. O arquivo `chat_session_index.json` lista as conversas, mas não contém as mensagens. Nas exportações mais antigas, escolha `conversations.json`.

Pesquise pelo título e selecione uma conversa para visualizar o Markdown como texto simples. Você pode copiar o texto ou salvar um único arquivo **.md**. O botão ZIP baixa **todas as conversas legíveis**, mesmo com uma pesquisa ativa. Os nomes dos arquivos recebem números para diferenciar as notas com o mesmo título.

## Quais respostas aparecem na nota?

A nota começa com o título da conversa. Em seguida, cabeçalhos separam suas perguntas das respostas do DeepSeek. A nota mantém as listas e os delimitadores dos blocos de código do texto original. Ficam de fora os blocos de raciocínio, os resultados de pesquisas na web, as chamadas de ferramentas e os anexos.

Se você pediu duas versões de um roteiro de viagem, a nota inclui apenas o ramo selecionado na exportação. O conversor parte de `current_message_id` ou `current_node` e segue os vínculos com as mensagens anteriores. Se não houver uma seleção, só aceita a conversa quando há um único caminho possível. Ele ignora sequências ambíguas ou incompletas e conversas sem texto legível. Guarde o arquivo original para consultar as outras respostas e os arquivos anexados.

## Limites e privacidade

Todo o processamento ocorre no navegador. Cada arquivo JSON pode ter até 64 MiB, com um limite total de 256 MiB de dados JSON e 10.000 conversas. Se o ZIP contiver outro arquivo compactado, use o [visualizador de arquivos compactados](../archive-viewer/) para localizar os arquivos das conversas.

A prévia não carrega imagens remotas nem links externos. Revise as informações confidenciais e as referências externas antes de compartilhar uma nota ou abri-la em outro aplicativo. Para obter uma versão para impressão, use o [conversor de Markdown para PDF](../markdown-to-pdf-converter/).

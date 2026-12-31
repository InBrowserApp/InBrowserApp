## Como exportar suas inscrições do YouTube para um leitor de RSS

No Google Takeout, selecione YouTube e YouTube Music. Na lista de dados incluídos, escolha as inscrições. Crie a exportação, baixe o arquivo e descompacte-o. Abra aqui o arquivo `subscriptions.csv` da pasta principal. Os nomes de arquivos e pastas podem variar conforme o idioma da sua conta.

Use o CSV original com as colunas de ID, URL e título do canal, nessa ordem. A ferramenta lê o arquivo extraído diretamente no navegador. Ela não acessa sua conta, não envia sua lista a um servidor nem solicita as páginas dos canais.

## Selecione os canais e baixe o OPML

No início, todos os canais válidos estão selecionados. Busque pelo nome ou pelo ID do canal e desmarque os canais que quiser excluir da exportação. Para exportar apenas alguns, limpe a busca, desmarque todos os resultados e selecione os canais desejados. A seleção é mantida quando você altera a busca.

Baixe o arquivo OPML e use a opção de importação do seu leitor de RSS. Os feeds ficam agrupados em uma pasta chamada YouTube. Use o [editor de OPML](../opml-editor/) para renomeá-los ou reorganizá-los. Se o leitor aceitar URLs de feeds individuais, copie os endereços selecionados, um por linha.

## O que acontece com as duplicatas e os canais ausentes?

Cada ID de canal único gera uma URL de feed no formato `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. O conversor mantém a primeira ocorrência de cada ID, usa o ID se o título estiver em branco e ignora linhas sem ID válido. Ele não verifica se o canal ainda está disponível.

Um arquivo OPML lista as assinaturas de feeds. Ele não contém vídeos nem altera sua conta do YouTube. Para trabalhar com os vídeos que você já assistiu, use o [conversor de histórico de exibição do YouTube para CSV](../youtube-watch-history-to-csv/).

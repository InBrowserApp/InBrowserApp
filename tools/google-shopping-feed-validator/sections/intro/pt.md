## Verifique seu feed do Google Shopping antes do envio

Abra um arquivo de produtos do Google Merchant Center ou cole o conteúdo. A ferramenta lê texto separado por tabulações e XML RSS ou Atom do Google. Você também pode verificar dados CSV antes de salvá-los como um arquivo separado por tabulações para o Merchant Center. Selecione **Testar exemplo** para ver como atributos ausentes e links incorretos aparecem. O arquivo é processado no navegador.

## Corrija campos, preços, disponibilidade e links

Cada produto precisa de um `id` próprio e de atributos básicos, incluindo título, descrição, link do produto, link da imagem, preço e disponibilidade. Mantenha os nomes dos atributos em inglês e use sublinhados em nomes como `image_link`. O relatório identifica a linha da planilha ou o item XML e mostra o ID do produto quando ele está presente.

Escreva preços como `19.99 USD`, com ponto decimal e código de moeda de três letras. Para disponibilidade, use `in_stock`, `out_of_stock`, `preorder` ou `backorder`. Adicione `availability_date` a itens em pré-venda ou aguardando reposição. Use links HTTP ou HTTPS completos e codifique os espaços nos URLs como `%20`.

## Verifique novamente o feed corrigido

Edite o arquivo original, abra-o novamente ou cole os dados atualizados e selecione **Verificar feed**. Em arquivos de texto, a linha 1 é o cabeçalho. No XML, os itens são numerados na ordem dos produtos no arquivo.

Essas verificações analisam o conteúdo do feed e a sintaxe dos links. O Merchant Center também compara o feed com as páginas dos produtos e aplica regras para seu mercado, categoria e conta. Consulte a [especificação dos dados do produto do Google](https://support.google.com/merchants/answer/7052112?hl=en) para conhecer esses requisitos e outros atributos.

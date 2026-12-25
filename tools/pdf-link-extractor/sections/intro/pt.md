## Como extrair links de um PDF

Escolha um PDF para ver os endereços por trás de textos e imagens clicáveis. Pesquise um domínio ou parte de um caminho para filtrar a lista. Copie um URL, todas as correspondências com um endereço por linha ou baixe os URLs e suas páginas em CSV. A cópia e a exportação incluem resultados além das linhas visíveis.

Um relatório pode vincular as palavras “Leia o estudo” nas páginas 2 e 7 a `https://example.org/study`. O extrator lista o endereço uma vez com ambas as páginas. As páginas são contadas a partir de 1 na ordem do arquivo, incluindo a capa. Os números impressos podem ser diferentes.

## Quais links aparecem na lista?

A ferramenta lê destinos HTTP e HTTPS de anotações de link do PDF. O leitor pode normalizar endereços, por exemplo adicionando uma barra final a um domínio. Consultas e fragmentos diferentes como `#results` permanecem separados. Saltos internos, marcadores, links de e-mail e números de telefone são excluídos.

Alguns visualizadores tornam endereços impressos clicáveis automaticamente. Se o PDF contiver apenas texto, use [Extrair texto de PDF](../pdf-text-extractor/) e depois [Extrair URLs de texto](../url-extractor/). Uma digitalização sem camada de texto pode precisar primeiro de [OCR de PDF](../pdf-ocr/).

## Confira os destinos antes de compartilhar

Compare os endereços com os rótulos visíveis antes de publicar uma brochura ou enviar um relatório. O PDF permanece no navegador. A ferramenta mostra links como texto sem abri-los ou verificar se funcionam. Confira domínios desconhecidos e remova tokens de acesso privados das listas compartilhadas.

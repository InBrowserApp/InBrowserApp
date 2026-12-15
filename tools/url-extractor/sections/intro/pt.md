## Como extrair links de um texto

Cole uma conversa, uma newsletter ou anotações em Markdown no campo **Texto original**. O extrator de URLs lista os endereços da web na ordem em que aparecem, um por linha. Ele funciona no navegador sem abrir os links. Se você editar o texto, a lista será atualizada na hora.

Por exemplo, ao colar `Leia [o guia](https://example.org/guide).`, você obtém `https://example.org/guide`. Se o endereço aparecer de novo, ele será contado mais uma vez. Com a opção **Remover duplicatas** ativada, só a primeira ocorrência aparece na lista. Desative a opção para manter todas as repetições, por exemplo, se quiser saber quantas vezes uma fonte foi citada.

## Quais endereços entram na lista?

O extrator busca endereços que começam com `http://`, `https://` ou `www.`. Ele ignora endereços de e-mail, caminhos relativos como `/guide` e domínios sem prefixo como `example.org`. Ao copiar o texto de uma página, inclua os endereços dos links. Se você copiar apenas o texto de um link, como “Leia mais”, não haverá uma URL para extrair.

Em geral, o extrator descarta a pontuação ao redor do link e os parênteses ou colchetes de fechamento sem o sinal de abertura correspondente. Os parênteses que fazem parte do endereço são mantidos, como em `https://example.org/wiki/Paris_(Texas)`. Em um texto sem formatação, nem sempre fica claro onde termina uma URL. Se o ponto final ou o ponto de interrogação fizer parte do endereço, compare o resultado com o original antes de usar a lista.

## Copiar links ou salvar um arquivo de texto

**Copiar URLs** envia a lista exibida para a área de transferência. Você pode colá-la em uma planilha ou em um documento. **Baixar TXT** salva a mesma lista em um arquivo de texto com codificação UTF-8. O texto original permanece intacto nos dois casos.

O extrator preserva a grafia de cada endereço, os parâmetros de consulta e os fragmentos. Por exemplo, `www.example.org/news?id=7#today` mantém o identificador do artigo e a seção. O extrator conta dois links separadamente se eles diferirem nas maiúsculas ou minúsculas, nos parâmetros ou na barra final.

Para remover os parâmetros de campanha dos links que começam com `http://` ou `https://`, use a ferramenta [Remover parâmetros de rastreio de URL](/pt/tools/url-tracking-cleaner/). Os endereços que começam com `www.` permanecem intactos. Para examinar uma URL completa, abra o [Analisador e Construtor de URL](/pt/tools/url-parser-builder/).

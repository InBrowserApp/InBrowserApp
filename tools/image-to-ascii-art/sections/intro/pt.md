## Transforme uma imagem em arte ASCII

Escolha um arquivo PNG, JPEG ou WebP estático ou teste o exemplo. Ajuste a largura ao local onde vai colar o texto. Comece com 80 caracteres para um terminal ou tente 120 para uma imagem mais detalhada. Copie o resultado ou baixe um arquivo de texto simples.

Uma silhueta bem definida em um fundo simples geralmente funciona melhor que uma cena cheia de detalhes. Use o [recortador de imagem](/pt/tools/image-cropper/) para remover distrações ou focar em um rosto.

## Como a imagem vira texto

Cada caractere representa o brilho de uma pequena região. Em um fundo claro, áreas escuras usam caracteres densos como `@` e `#`. Áreas claras usam pontos ou espaços. Inverta o mapeamento para texto claro em fundo escuro. Áreas transparentes se misturam ao fundo escolhido.

A maioria dos caracteres monoespaçados é mais alta que larga. O conversor trata cada célula como duas vezes mais alta que larga. Assim, uma imagem quadrada com 80 caracteres de largura produz 40 linhas. A saída é limitada a 320 linhas.

## Mantenha a imagem alinhada

Use uma fonte monoespaçada e preserve espaços e quebras de linha. Para um README em Markdown, cole a arte dentro de um bloco de código delimitado. Se as linhas quebrarem, reduza a largura. O arquivo TXT contém apenas caracteres, então usa as cores e a fonte do editor.

Para criar letras grandes a partir de uma frase, experimente o [gerador de arte ASCII](/pt/tools/ascii-art-generator/). Para extrair palavras escritas de uma imagem, use [Imagem para texto (OCR)](/pt/tools/image-to-text-converter/).

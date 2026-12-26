## Como posterizar uma foto

Escolha uma imagem PNG, JPEG ou WebP ou teste o exemplo. Para criar um pôster ou uma referência de pintura, comece com **4 níveis por canal**. Experimente 2 para destacar as formas ou 8 para manter os detalhes do rosto. Compare com o original em tamanho real antes de baixar.

## Quantas cores terá a imagem?

Os valores de vermelho, verde e azul são arredondados separadamente para o nível mais próximo. Com 4 níveis, cada canal pode valer 0, 85, 170 ou 255. Veja um exemplo de pixel RGB: `(60, 150, 220)` → `(85, 170, 255)`. Para pixels opacos, 4 níveis por canal permitem **até 64 cores RGB** e 2 níveis permitem até 8 cores.

Para obter pontos pretos e brancos, use a [reticulação de imagens](../image-dithering/). Para criar caminhos editáveis, [vetorize o resultado](../image-vectorizer/).

O PNG preserva as dimensões em pixels e a transparência do original. Nos pixels semitransparentes, o arredondamento feito pelo navegador pode alterar um pouco os valores RGB sem mudar o canal alfa.

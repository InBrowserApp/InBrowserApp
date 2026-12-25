## Transforme uma foto em pontos pretos e brancos

Escolha um PNG, JPEG ou WebP estático ou teste o exemplo. Comece com **100%** para preservar as nuances de rostos e céus. Reduza a intensidade para obter contornos mais limpos em um logotipo. Em **0%**, um único limiar de brilho transforma cada pixel em preto ou branco.

Compare o resultado com o original e use o tamanho real para examinar o padrão de pontos. A prévia ajustada pode parecer cinza porque o navegador redimensiona pontos vizinhos juntos. Baixe o PNG para manter as dimensões originais em pixels.

## Como funciona a reticulação de Floyd–Steinberg

Cada pixel é composto sobre branco e convertido em um valor de brilho. Ele é substituído pelo valor preto ou branco mais próximo. Na intensidade máxima, a diferença é distribuída a quatro pixels vizinhos ainda não processados. O pixel à direita recebe 7/16, e os três abaixo recebem 3/16, 5/16 e 1/16 da esquerda para a direita.

Por exemplo, uma área cinza média se torna uma mistura de pontos pretos e brancos. Vista de longe, a trama sugere um tom intermediário, embora o resultado contenha apenas duas cores.

## Prepare imagens para papel eletrônico ou impressão térmica

[Redimensione primeiro a imagem](/tools/image-resizer/) para a resolução do dispositivo. Para uma tela de 800 × 480 pixels, prepare uma imagem de 800 × 480 antes de aplicar o pontilhamento. Redimensionar depois pode borrar o padrão e introduzir cinza novamente.

O PNG usa pixels pretos e brancos opacos. Sua codificação pode usar mais de um bit por pixel. Se seu software exigir um BMP de 1 bit, abra o PNG baixado no [conversor BMP](/tools/image-to-bmp-converter/) e escolha a opção de 1 bit.

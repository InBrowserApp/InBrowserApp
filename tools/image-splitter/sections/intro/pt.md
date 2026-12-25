## Como dividir uma foto em várias imagens

Escolha uma imagem estática em PNG, JPEG ou WebP, arraste o arquivo para a página ou cole uma captura de tela. A prévia é atualizada assim que você altera o número de linhas ou colunas. É possível usar até 10 linhas e 10 colunas.

- **Panorama ou carrossel.** Com uma linha e três colunas, uma foto de 3.240 × 1.080 px se divide em três quadrados de 1.080 px de lado.
- **Captura de tela longa.** Use uma coluna e duas linhas para separar a metade superior da inferior.
- **Grade de fotos.** Escolha três linhas e três colunas para obter nove imagens.

Selecione uma parte para ver as dimensões exatas em pixels e baixá-la em PNG. O arquivo ZIP reúne todas as partes, numeradas da esquerda para a direita em cada linha, de cima para baixo. Os números e as linhas aparecem apenas na prévia.

## E se as dimensões da imagem não forem divisíveis pelo número de linhas ou colunas?

A imagem mantém a resolução original. Cada corte passa entre dois pixels, por isso partes vizinhas podem ter um pixel de diferença. Por exemplo, ao dividir uma foto de 1.000 px de largura em três colunas, as larguras ficam em 333, 334 e 333 px. Nenhum pixel das bordas se perde ou aparece em mais de uma parte.

Para obter partes com as mesmas dimensões, use primeiro o [recortador de imagens](/tools/image-cropper/). Escolha uma largura divisível pelo número de colunas e uma altura divisível pelo número de linhas. Para extrair elementos gráficos de jogos com espaços ou margens, use a ferramenta para [montar e dividir folhas de sprites](/tools/sprite-sheet-tool/).

## Qualidade dos arquivos e privacidade

A imagem fica no navegador. O formato PNG preserva a transparência e evita uma nova compressão em JPEG. Os arquivos podem ocupar mais espaço que o JPEG original. O limite para a imagem de entrada é de 50 MiB e 40 megapixels. Partes muito grandes podem ultrapassar o tamanho máximo da área de desenho do navegador. Para reunir várias imagens em uma só, use o [combinador de imagens](/tools/image-combiner/).

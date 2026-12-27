## Como criar uma imagem em meio-tom

Abra uma imagem estática em PNG, JPEG ou WebP ou teste a foto da Apollo 11. Para simular um jornal, comece com **12 px** de espaçamento e tinta preta sobre papel branco. Para um pôster de quadrinhos, experimente azul-escuro sobre amarelo-claro. Um bom contraste destaca o assunto da foto.

Selecione **Tamanho real** antes de baixar. Na prévia reduzida, os pontos podem parecer cinza ou formar ondas (efeito moiré). O PNG mantém as dimensões originais em pixels. No cálculo da cobertura média de tinta por célula, os pixels transparentes contam como zero. Ainda assim, o ponto da mesma célula pode cobri-los.

## Como o espaçamento afeta o resultado

Em uma imagem de 1.200 px de largura, cabem 100 colunas de pontos com espaçamento de 12 px e 50 com 24 px. Pontos próximos preservam detalhes de rostos e letras. Pontos afastados realçam a retícula à distância. Se o tamanho final for fixo, [redimensione a imagem](../image-resizer/) antes.

O brilho médio de cada célula define até onde a tinta se espalha a partir do centro. Nas áreas claras aparece mais papel. No cinza médio, a tinta cobre cerca de metade da célula. Os pontos podem se tocar nas sombras profundas e as cores podem se misturar nas bordas.

## Meio-tom ou dithering?

No meio-tom, os pontos variam de tamanho em uma grade regular. A [reticulação em preto e branco](../image-dithering/) distribui pixels pretos e brancos para simular tons de cinza em telas monocromáticas. Para transições suaves sem pontos, use o [gerador de imagens em duotone](../duotone-image-generator/).

O resultado é um PNG opaco para trabalhos gráficos. A ferramenta não separa chapas CMYK nem define a lineatura física de impressão.

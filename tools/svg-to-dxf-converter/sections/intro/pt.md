## Converter contornos SVG em DXF

Abra ou solte um arquivo vetorial `.svg` ou experimente o exemplo da placa de montagem. Confira a prévia e as dimensões dos contornos, escolha milímetros ou polegadas e clique em **Baixar DXF**. O DXF em formato ASCII contém polilinhas editáveis que você pode abrir em um programa CAD para preparar desenhos para corte a laser ou usinagem em fresadora CNC.

## Como a escala do SVG é preservada?

O conversor usa o tamanho da página do SVG e o atributo `viewBox` para posicionar a geometria. As medidas em pixels são convertidas à razão de 96 pixels por polegada. Por exemplo, um contorno de 96 pixels de largura é exportado com 25,4 mm ou 1 polegada de largura. Trocar a unidade altera as coordenadas e a unidade configurada no DXF, preservando o tamanho físico. Confira as dimensões no seu programa CAD ou de corte antes da usinagem.

## O que é convertido?

Caminhos, retângulos, círculos, elipses, linhas e polígonos viram polilinhas. O conversor aplica os atributos SVG `transform` dos grupos e mantém os contornos fechados. As curvas são aproximadas por segmentos retos curtos para que o arquivo possa ser aberto em programas que trabalham com polilinhas. A prévia mostra essa geometria sem as cores, os preenchimentos ou a espessura dos traços do SVG.

Antes de abrir o SVG, converta o texto e os símbolos vinculados em caminhos no seu editor vetorial. Imagens raster, conteúdo recortado ou mascarado, SVGs aninhados e formas posicionadas por CSS são ignorados. Para incluir a geometria que usa CSS, exporte-a como caminhos no seu editor. Use o [Visualizador de DXF](../dxf-viewer/) para inspecionar o desenho exportado ou experimente o [Conversor de DXF para SVG](../dxf-to-svg-converter/) para fazer a conversão inversa.

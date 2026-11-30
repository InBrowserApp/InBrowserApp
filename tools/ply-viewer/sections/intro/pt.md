## Abrir uma nuvem de pontos ou malha PLY

Abra ou solte um arquivo `.ply` para inspecioná-lo em 3D. O visualizador lê arquivos PLY em texto ASCII e arquivos binários nos formatos little-endian e big-endian. Você pode examinar nuvens de pontos de escaneamentos e malhas poligonais exportadas por programas 3D. O arquivo fica no seu dispositivo. Experimente a amostra de terreno colorido para explorar uma nuvem de pontos.

## Inspecionar pontos, superfícies e cores

Arraste para girar e use a roda do mouse ou o gesto de pinça para ajustar o zoom. Em uma nuvem de pontos, ajuste **Tamanho do ponto** para enxergar melhor os pontos mais espaçados ou distinguir os que estão muito próximos. O tamanho do ponto altera a prévia na tela. Para malhas, você pode mudar para a visualização em malha de arame ou medir a distância entre dois pontos da superfície.

Os arquivos PLY podem armazenar uma cor RGB diferente para cada ponto ou vértice da malha. O visualizador usa essas cores quando estão presentes. A geometria PLY padrão armazena coordenadas e pode descrever faces poligonais ligando os vértices. O visualizador divide esses polígonos em triângulos para exibi-los.

## Conferir contagens e dimensões

**Pontos** indica o número de posições em uma nuvem de pontos. Para malhas, **Vértices** informa a quantidade de vértices no arquivo e **Triângulos** indica quantos triângulos são exibidos. As dimensões totais usam as coordenadas do arquivo. O PLY não define uma unidade de comprimento padrão. Para interpretar os valores, use a unidade do scanner original ou das configurações de exportação.

Para uma malha salva como STL, abra o [Visualizador de STL](../stl-viewer/).

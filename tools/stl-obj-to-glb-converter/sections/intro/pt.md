## Converter STL ou OBJ em GLB

Escolha um STL ou OBJ ou experimente um dos modelos de exemplo. Para um OBJ com textura, selecione juntos o OBJ, a biblioteca de materiais MTL e as texturas PNG, JPEG ou WebP. O conversor cria um único arquivo glTF 2.0 binário com a malha, os materiais compatíveis e as imagens incorporados. Gire o modelo na prévia para conferir o resultado e selecione **Baixar GLB**. Toda a conversão acontece no seu dispositivo.

Use GLB quando precisar de um único arquivo para um site, uma apresentação ou um visualizador 3D. STL normalmente contém triângulos para impressão 3D. OBJ também pode conter grupos nomeados, coordenadas de textura e referências a materiais. Esses dados são mantidos quando os arquivos associados estão disponíveis.

## Incluir materiais e texturas do OBJ

Mantenha os nomes originais dos arquivos referenciados pelo OBJ e pelo MTL. Use **Abrir pasta** se as texturas estiverem em subpastas ou se mais de uma tiver o mesmo nome. Se você já abriu o OBJ, use **Adicionar materiais e texturas** para incluir o MTL e as imagens correspondentes. Mesmo que faltem arquivos, o OBJ é convertido com os materiais encontrados.

O conversor preserva as cores difusas, a opacidade e as texturas de cor base compatíveis. Propriedades complexas de shaders antigos podem ter uma aparência diferente em visualizadores glTF. Experimente o OBJ com textura de exemplo para ver como o modelo, o arquivo de materiais e a imagem são reunidos em um único GLB.

## Ajustar o tamanho e a orientação do modelo

GLB usa metros e o eixo Y para cima. STL e OBJ não definem uma unidade de comprimento padrão para as coordenadas. Em **Unidades de origem**, escolha as unidades usadas pelo programa que exportou o modelo. Por exemplo, um STL com 50 unidades de largura desenhado em milímetros fica com 0,05 metro de largura no GLB. Por padrão, o STL usa milímetros e o eixo Z para cima, e o OBJ usa metros e o eixo Y para cima.

Use **Eixo vertical** se o modelo original usa outro eixo para cima. Abra o arquivo baixado no [Visualizador de GLB / glTF](../gltf-viewer/) para conferi-lo separadamente. Se precisar inspecionar ou reparar uma malha antes da impressão, use [Reparo de malhas STL](../stl-mesh-repair/).

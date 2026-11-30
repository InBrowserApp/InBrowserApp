## Converter STEP ou STP para GLB

Clique em **Abrir arquivo** ou solte um modelo `.step` ou `.stp` no conversor. A conversão ocorre no navegador e o arquivo fica no seu dispositivo. Exporte a montagem com todas as peças em um único arquivo STEP. Clique em **Experimentar um exemplo** para converter o suporte de montagem. Em seguida, clique em **Baixar GLB** e abra o resultado no [Visualizador de GLB / glTF](../gltf-viewer/).

## Conferir a escala e a orientação

O GLB reúne uma cena 3D em um único arquivo glTF binário para visualizadores web e outros aplicativos. O GLB usa metros. Uma aresta de 60 mm no modelo STEP mede 0,06 m no GLB. O conversor mapeia o eixo Z do modelo STEP para o eixo Y vertical do glTF. As peças mantêm suas posições umas em relação às outras.

## O que o GLB preserva

O conversor transforma as superfícies CAD compatíveis em malhas triangulares, mantém cada peça como uma malha separada e preserva as cores compatíveis dos corpos e das faces. As superfícies curvas são aproximadas pela malha. Guarde o arquivo STEP para editar ou medir as superfícies CAD originais.

Para inspecionar o modelo CAD antes da conversão, abra-o no [Visualizador de STEP](../step-viewer/). Para um fatiador que aceita STL, use o [Conversor de STEP para STL](../step-to-stl-converter/).

## Converter STEP ou STP para Wavefront OBJ

Clique em **Abrir arquivo** ou solte um modelo `.step` ou `.stp`. Para converter uma montagem, exporte primeiro um único arquivo STEP com todas as peças. Clique em **Experimentar um exemplo** para converter um suporte de montagem. Depois, baixe o arquivo `.obj` e abra o resultado no [Visualizador de OBJ](../obj-viewer/) ou no seu software de modelagem 3D. O conversor funciona localmente no navegador.

## Preservar a posição das peças, a escala e os eixos

O formato OBJ armazena coordenadas sem unidades. O conversor expressa as coordenadas em milímetros, então uma aresta de 60 mm tem comprimento 60 nas coordenadas do OBJ. Escolha milímetros ao importar o arquivo ou aplique o fator de escala adequado se o seu projeto usa metros. A conversão mantém os eixos do modelo STEP e a posição das peças. Se o programa de importação pedir um eixo vertical, escolha o que corresponde à orientação do modelo de origem.

## O que o OBJ preserva

O conversor transforma as superfícies CAD compatíveis em triângulos, salva as peças exportadas como objetos com nome e inclui as normais dos vértices quando disponíveis. Os triângulos aproximam as superfícies curvas. Guarde o arquivo STEP para editar ou medir a geometria CAD original. O arquivo `.obj` contém a geometria. Para preservar as cores compatíveis dos corpos e das faces em um único arquivo, use o [Conversor de STEP para GLB](../step-to-glb-converter/).

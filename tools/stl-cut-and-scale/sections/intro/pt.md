## Dividir um STL para impressão 3D

Abra ou solte um arquivo `.stl` ASCII ou binário. Em **Cortar**, escolha o eixo X, Y ou Z. O plano é perpendicular ao eixo escolhido. Mova o controle deslizante ou informe uma posição nas coordenadas originais do modelo e selecione **Cortar modelo**. A prévia separa as duas peças para que você possa inspecionar as novas faces. Baixe um dos lados como STL ou salve os dois e importe-os no seu fatiador.

Isso é útil quando o modelo é alto demais para a impressora, quando você quer imprimir as peças em orientações diferentes ou quando só precisa de uma seção. O corte cria faces onde o plano atravessa o sólido. As peças exportadas mantêm suas posições originais, permitindo reuni-las em um programa que preserve as coordenadas do STL na importação.

## Redimensionar um STL por porcentagem

Em **Redimensionar**, informe uma porcentagem e compare as dimensões resultantes em X, Y e Z com o tamanho original. Use 50% para reduzir todas as dimensões à metade ou 200% para duplicá-las. O redimensionamento mantém as proporções do modelo e usa a origem do arquivo como referência. O STL armazena coordenadas sem indicar uma unidade. Use a mesma unidade de comprimento do modelo original ou do fatiador.

## Trabalhar com uma malha fechada

O corte por um plano exige um sólido fechado com faces orientadas de forma consistente, para que as novas superfícies possam ser fechadas. Se a malha tiver aberturas ou faces com orientação inesperada, experimente o [Reparo de malhas STL](/tools/stl-mesh-repair/) e confira o resultado antes de cortar de novo. Ainda é possível redimensionar malhas de superfície. Todo o processamento ocorre no navegador.

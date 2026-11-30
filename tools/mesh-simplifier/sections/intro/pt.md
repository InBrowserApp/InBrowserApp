## Reduzir a quantidade de triângulos de uma malha STL ou OBJ

Abra ou solte um arquivo `.stl` ASCII ou binário ou um arquivo `.obj` com faces poligonais. Ajuste **Triângulos a manter** e selecione **Simplificar malha**. Uma meta de 20% pede que cerca de um quinto dos triângulos seja mantido. Isso pode facilitar o compartilhamento de um escaneamento denso ou a abertura de um modelo com muitos polígonos em um fatiador ou editor.

O simplificador contrai arestas dentro de um limite de desvio da forma e preserva as bordas das superfícies abertas. A meta serve de referência. Detalhes finos, cantos vivos ou bordas abertas podem exigir mais triângulos. Compare as contagens finais para ver quanta geometria foi removida.

## Comparar a forma antes de baixar

Alterne entre **Original** e **Simplificada** para examinar as duas versões na mesma vista. Ative **Malha de arame** para ver onde a quantidade de triângulos diminuiu. Gire o modelo e confira os detalhes importantes para o seu uso, como furos pequenos, arestas e o contorno de uma peça escaneada.

Salve o resultado como STL ou OBJ no sistema de coordenadas do arquivo original. O OBJ exportado contém a geometria dos triângulos. As atribuições de materiais, coordenadas UV e texturas ficam de fora. O modelo é processado no seu dispositivo. Para verificar se há furos ou outros problemas de topologia, abra o [Verificador de volume e topologia da malha](/tools/mesh-inspector/).

## Converter PLY para STL ou OBJ

Clique em **Abrir arquivo PLY** ou solte um arquivo `.ply` ASCII ou binário. Selecione STL ou OBJ em **Formato de saída** e baixe o arquivo convertido. Clique em **Experimentar um exemplo** para converter uma pequena rampa formada por faces poligonais. Você pode mudar o formato de saída usando o mesmo arquivo de origem. A conversão ocorre localmente no navegador.

## Escolher o formato de saída para o modelo

Use STL para abrir uma malha de superfície em um fatiador. O conversor divide as faces poligonais em triângulos e gera um STL binário. Se você tem uma nuvem de pontos sem faces, use OBJ para manter os pontos e abra o arquivo em um visualizador de OBJ com suporte a dados de pontos. Para obter uma malha imprimível a partir de uma nuvem de pontos, use primeiro uma ferramenta de reconstrução de superfícies.

## O que acontece com a escala, as normais e as cores?

Os dois formatos preservam os eixos e as unidades das coordenadas originais. Se o PLY usa milímetros, escolha milímetros ao importar o resultado no próximo aplicativo. O STL usa coordenadas de precisão simples e armazena as faces e suas normais. O OBJ preserva a geometria da superfície e as normais dos vértices presentes no PLY. Esses arquivos exportam a geometria. Para conferir as cores do arquivo original, use o [Visualizador de PLY](../ply-viewer/).

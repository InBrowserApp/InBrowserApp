## Como transformar um mapa de altura em um mapa de normais

Escolha uma imagem estática PNG, JPEG ou WebP ou carregue o exemplo de ladrilhos em relevo. Prefira um mapa de altura em tons de cinza com as regiões altas mais claras. Se uma ranhura parecer saliente na renderização, inverta o relevo. Ajuste a intensidade e confira o resultado em tamanho real antes de baixar o PNG.

O mapa de normais altera a iluminação da superfície sem adicionar geometria. As juntas de uma parede de tijolos podem parecer rebaixadas, mas o contorno permanece igual. Em uma foto colorida, o brilho define a altura. Pintura, sombras e reflexos podem criar relevos indesejados.

## OpenGL ou DirectX?

Escolha **OpenGL (+Y)** se o sentido positivo do canal verde apontar para cima, como no Godot, ou **DirectX (−Y)** para o sentido oposto. Se a iluminação parecer invertida na vertical, mude o formato ou inverta o verde na importação. Fazer as duas coisas anula a mudança. Importe o PNG como mapa de normais ou dados sem cor para que o renderizador interprete os canais como direções.

## Cores e tratamento das bordas

Um filtro de Sobel mede as inclinações em uma área de 3 × 3 pixels. A intensidade ajusta as inclinações antes da normalização do vetor. Vermelho, verde e azul codificam X, Y e Z no espaço tangente. As áreas planas são azul-violeta, com valores RGB `128, 128, 255`. O navegador lê 8 bits por canal e trata as transparências como se estivessem sobre fundo preto. O PNG é opaco e mantém as dimensões originais.

Se a textura já se repete sem emendas visíveis, conecte as bordas para obter amostras do lado oposto. Caso contrário, o filtro repete o pixel da borda mais próxima. Ajuste antes o [brilho e o contraste](../image-brightness-contrast/) ou inspecione texturas de GPU com o [visualizador de DDS e KTX2](../dds-ktx2-viewer/).

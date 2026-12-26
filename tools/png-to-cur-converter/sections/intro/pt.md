## Como criar um cursor do Windows a partir de um PNG

Escolha um PNG com fundo transparente. Para um ponteiro padrão, comece com 32 × 32 pixels; para um desenho maior, experimente 48 ou 64 pixels. O conversor centraliza a imagem inteira em um quadrado e adiciona espaço transparente ao lado mais curto. Se o ponteiro parecer muito pequeno, [recorte primeiro as margens vazias](../transparent-image-trimmer/).

Na visualização ampliada, selecione a ponta da seta ou o centro da mira. Mova o mouse sobre a área de teste para verificar o alinhamento e baixe o arquivo `.cur` estático. A imagem permanece no navegador.

## Onde posicionar o ponto de clique?

O ponto de clique é o único pixel que o Windows usa para os cliques. As coordenadas começam em (0, 0), no canto superior esquerdo. X aumenta para a direita e Y para baixo. Por exemplo, se a ponta de uma seta estiver a quatro pixels da borda esquerda e a dois da superior, defina X como 4 e Y como 2. Em um cursor de 32 × 32 pixels, cada coordenada vai de 0 a 31.

## Como usar um arquivo CUR no Windows

Salve o arquivo em um local permanente. Pressione **Win + R**, digite `main.cpl` e abra a guia **Ponteiros**. Selecione uma função como **Seleção normal**, escolha **Procurar**, abra o arquivo CUR e clique em **Aplicar**. O Windows pode redimensionar o ponteiro conforme as configurações de exibição e acessibilidade.

Renomear um arquivo PNG ou ICO não adiciona um ponto de clique. Use o [conversor de ICO](../image-to-ico/) para ícones de aplicativos. Ponteiros animados usam outro formato: ANI.

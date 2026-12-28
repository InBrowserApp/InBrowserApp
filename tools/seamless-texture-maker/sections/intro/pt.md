## Como criar uma textura sem emendas a partir de uma foto

Escolha uma foto de perto de pedra, areia, grama ou papel com iluminação uniforme. Alterne entre **Original** e **Repetida** para comparar uma repetição 3 × 3 antes e depois da mistura. Observe as junções onde quatro cantos se encontram. Use **Bloco único** para conferir a imagem que será baixada.

Comece com 20% de sobreposição. Aumente se uma linha reta ainda se destacar. Reduza se os detalhes aparecerem duplicados. A ferramenta mistura as bordas opostas na horizontal e na vertical, incluindo a transparência. Ela não consegue alinhar fileiras de tijolos, remover uma sombra forte ou ocultar um objeto marcante que se repete em cada bloco. [Recorte a imagem](../image-cropper/) primeiro para excluir esses elementos.

## Por que o PNG é menor que minha imagem?

A sobreposição usa parte da foto duas vezes. Em uma foto de **1000 × 600 px** com 20%, as bordas esquerda e direita compartilham uma faixa de 200 px e as bordas superior e inferior compartilham 120 px. O bloco resultante mede **800 × 480 px**. Cada sobreposição é arredondada para um pixel inteiro, com um mínimo de três pixels.

## Como usar sua textura repetível

O download contém um único bloco PNG em todos os modos de prévia. Para um fundo na web, defina `background-repeat: repeat` no CSS. Em um material 3D, use repetição nos dois eixos. Para uma textura de altura em tons de cinza, o [gerador de mapas normais](../normal-map-generator/) pode conectar as bordas ao calcular os detalhes da superfície.

## Converter um Plus Code em coordenadas GPS

Um Plus Code, também chamado Open Location Code, identifica uma área retangular. Ele pode descrever uma entrada de entrega ou ponto de encontro sem endereço de rua. Cole um código completo com o sinal de mais para obter o centro e os dois cantos. As coordenadas permanecem no navegador.

Por exemplo, `8FVC2222+22` tem centro em `47.0000625, 8.0000625`. O primeiro número é a latitude e o segundo a longitude. Todos os pontos da célula compartilham o código, portanto a decodificação não recupera a leitura GPS original.

## Como usar um Plus Code curto

Um endereço local pode mostrar apenas `2222+22` seguido de um nome de lugar. Informe somente o código e um ponto próximo como `47, 8` neste exemplo. O conversor restaura o prefixo ausente encontrando a célula correspondente mais próxima. Ele não procura nomes de lugares.

O mesmo código curto pode indicar muitos locais. Uma referência distante pode produzir um resultado errado. Confira as coordenadas e compartilhe o código completo quando o destinatário estiver em outro lugar.

## Escolher a precisão

Para gerar um código, informe latitude e longitude em graus decimais. Para graus, minutos e segundos, use primeiro o [conversor de coordenadas](/pt/tools/dms-coordinate-converter/). Com vírgulas decimais, informe `47,0000625; 8,0000625`.

Os 10 caracteres padrão excluem o sinal de mais. A célula tem cerca de 14 metros de altura e até 14 metros de largura no equador. Um 11º caractere divide a célula em cinco linhas e quatro colunas. Mais dígitos não melhoram a precisão do sensor GPS. A [especificação Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) define até 15 caracteres significativos. Para outra grade, use o [conversor Geohash](/pt/tools/geohash-encoder-decoder/).

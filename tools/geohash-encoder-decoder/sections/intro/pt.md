## Converter coordenadas em Geohash

Insira primeiro a latitude e depois a longitude em graus decimais. Por exemplo, `42.6, -5.6` produz `ezs42` com cinco caracteres. Se usar vírgulas decimais, insira `42,6; -5,6`. Para coordenadas em graus, minutos e segundos, use primeiro o [conversor de latitude e longitude](/pt/tools/dms-coordinate-converter/).

Para decodificar um Geohash, cole o código e copie o centro ou um dos cantos. Os pares de coordenadas estão sempre na ordem **latitude, longitude**. GeoJSON usa a ordem inversa. Todas as conversões são feitas no navegador sem enviar coordenadas a um serviço de mapas.

## Por que o ponto decodificado é diferente?

Um Geohash identifica uma célula retangular de uma grade. A decodificação de `ezs42` fornece o centro `42.60498046875, -5.60302734375`. Todos os pontos dentro da célula compartilham o mesmo código, portanto o ponto original não pode ser recuperado apenas pelo código. Os cantos sudoeste e nordeste descrevem o retângulo delimitador.

## Como o comprimento afeta a precisão?

O Geohash divide alternadamente longitude e latitude, começando pela longitude. Cada caractere codifica cinco decisões e divide a célula anterior em 32 células menores. Um código mais curto indica uma célula superior maior. O tamanho exibido estima a largura na latitude do centro e a altura ao longo de um meridiano usando um modelo esférico da Terra. As células ficam mais estreitas em direção aos polos.

Pontos próximos podem ficar em lados opostos de um limite da grade e ter prefixos muito diferentes. Para medir uma distância, use a [calculadora de distância GPS](/pt/tools/latitude-longitude-distance-calculator/) com as coordenadas originais.

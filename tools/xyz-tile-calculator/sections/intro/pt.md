## Encontre um bloco XYZ pela latitude e longitude

Insira coordenadas decimais na ordem latitude, longitude e escolha o nível de zoom. Para verificar uma entrada de cache offline, abra a aba de bloco XYZ e cole um caminho como `18/232798/103246.png`. A calculadora usa Web Mercator e nunca solicita imagens de mapa.

Por exemplo, `35.6590699, 139.7006793` em Tóquio no zoom 18 corresponde a `18/232798/103246`. O caminho TMS da mesma área é `18/232798/158897`. Use o [visualizador MBTiles](/pt/tools/mbtiles-viewer/) ou o [visualizador PMTiles](/pt/tools/pmtiles-viewer/) para examinar um arquivo.

## Por que as linhas XYZ e TMS são diferentes?

No zoom `z`, o mundo tem `2^z` colunas e o mesmo número de linhas. As colunas aumentam para leste. As linhas XYZ começam na borda norte e aumentam para sul. A grade TMS global Web Mercator conta a partir do sul, então `TMS y = 2^z − 1 − XYZ y`.

Uma quadkey codifica o caminho por quatro quadrantes em cada nível. Seu comprimento é igual ao zoom. Mantenha os zeros iniciais. No zoom zero, o único bloco é `0/0/0` e a quadkey está vazia.

## Como ler os limites

O centro é o ponto médio no espaço projetado convertido em latitude e longitude. A caixa delimitadora lista graus WGS84 na ordem oeste, sul, leste, norte. Para metros projetados, use o [transformador de coordenadas](/pt/tools/epsg-coordinate-transformer/).

Em uma borda interna, é escolhido o bloco a leste ou ao sul. A longitude −180° usa a primeira coluna e +180° a última. Latitudes além de aproximadamente ±85,051129° são limitadas ao quadrado Web Mercator. Consulte as [fórmulas de blocos do OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).

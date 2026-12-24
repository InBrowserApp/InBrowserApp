## Qual a distância entre duas coordenadas GPS?

Cole cada par na ordem **latitude, longitude**, em graus decimais. Norte e leste são positivos. Use sinal de menos para sul ou oeste. Por exemplo, Londres fica perto de `51.5074, -0.1278`. Com vírgulas decimais, separe os valores por ponto e vírgula: `51,5074; -0,1278`. Para graus, minutos e segundos, use primeiro o [conversor de coordenadas](/pt/tools/dms-coordinate-converter/).

## Distância no elipsoide WGS 84

O cálculo segue um caminho mais curto sobre o elipsoide WGS 84, um modelo da Terra ligeiramente achatado nos polos. O cálculo haversine usa uma esfera, então o resultado pode diferir. A distância exclui altitude, terreno e desvios rodoviários. As coordenadas permanecem no navegador.

De `0, 0` a `0, 1` ao longo do equador, a distância é de cerca de **111,319 km**. O azimute inicial é **90°** e o ponto médio é `0, 0.5`. Uma milha internacional equivale a 1.609,344 metros e uma milha náutica a 1.852 metros.

## Azimute e ponto médio geográfico

O azimute inicial é medido no sentido horário a partir do norte verdadeiro no ponto de partida. Ele pode mudar ao longo do caminho. Troque os pontos para encontrar o azimute de volta. Em um polo, o azimute usa a longitude informada como referência.

O ponto médio fica na metade do caminho pela superfície. Por exemplo, de `0, 179` a `0, -179`, ele fica no meridiano de 180°. Calcular a média das longitudes o colocaria no lado oposto da Terra. Para alguns pares, incluindo antípodas, existem vários caminhos mais curtos.

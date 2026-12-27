## Como decodificar uma rota

Escolha **Decodificar** e cole a polilinha codificada obtida em uma resposta de cálculo de rotas. Copie as coordenadas resultantes ou confira a forma no mapa offline. Cada linha começa com a latitude, seguida da longitude. O GeoJSON usa a ordem inversa. Se você já tiver uma rota GeoJSON, abra-a no [visualizador de GeoJSON](../geojson-viewer/).

O [exemplo do Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=pt-br) com cinco casas decimais é decodificado em três pontos:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Para fazer o inverso, escolha **Codificar** e insira um par por linha. Separe os valores com uma vírgula ou use ponto e vírgula com vírgulas decimais, como em `38,5; -120,2`. Linhas vazias são ignoradas. A ordem dos pontos importa.

## Qual precisão devo escolher?

Use **5** para o formato padrão de polilinha codificada do Google e **6** para `polyline6` de serviços como o OSRM. A string não armazena essa configuração. Uma precisão incorreta pode produzir coordenadas válidas dez vezes menores ou maiores. Confira um ponto conhecido antes de usar o resultado.

A codificação arredonda as coordenadas para a precisão escolhida e armazena as alterações entre pontos. A decodificação não recupera os algarismos perdidos no arredondamento. O mapa conecta os pontos sem consultar estradas nem enviar coordenadas a um servidor de mapas.

## Por que a decodificação de uma polilinha falha?

Em uma string JSON, uma barra invertida aparece como `\\`. Primeiro interprete o JSON e cole o valor real com uma única barra invertida para cada par escapado. Não inclua aspas nem um valor codificado para URL. Esta ferramenta processa polilinhas bidimensionais no formato Google, não HERE Flexible Polyline.

Para um trajeto GPX, adicione cabeçalhos de latitude e longitude e use o [conversor de CSV para GPX](../csv-to-gpx-converter/).

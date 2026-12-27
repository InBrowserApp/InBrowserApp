## Como descodificar um percurso

Escolha **Descodificar** e cole a polilinha codificada obtida numa resposta de cálculo de percurso. Copie as coordenadas resultantes ou verifique a forma no mapa offline. Cada linha começa pela latitude e depois a longitude. O GeoJSON usa a ordem inversa. Se já tiver um percurso GeoJSON, abra-o no [visualizador de GeoJSON](../geojson-viewer/).

Por exemplo, o [exemplo do Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=pt) com cinco casas decimais é descodificado em três pontos:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Para fazer o inverso, escolha **Codificar** e introduza um par por linha. Separe os valores com uma vírgula ou use um ponto e vírgula com vírgulas decimais, como em `38,5; -120,2`. As linhas vazias são ignoradas. A ordem dos pontos importa.

## Que precisão devo escolher?

Use **5** para o formato padrão de polilinha codificada do Google e **6** para `polyline6` de serviços como o OSRM. A cadeia não guarda esta definição. Uma precisão errada pode produzir coordenadas válidas dez vezes menores ou maiores. Verifique um ponto conhecido antes de usar o resultado.

A codificação arredonda as coordenadas à precisão escolhida e guarda as alterações entre pontos. A descodificação não consegue recuperar os algarismos perdidos no arredondamento. O mapa liga os pontos sem procurar estradas nem enviar coordenadas para um servidor de mapas.

## Porque falha a descodificação de uma polilinha?

Numa cadeia JSON, uma barra invertida aparece como `\\`. Analise primeiro o JSON e cole o valor real com uma única barra invertida por cada par escapado. Não inclua aspas nem um valor codificado para URL. Esta ferramenta processa polilinhas bidimensionais no formato Google, não HERE Flexible Polyline.

Para um trajeto GPX, adicione cabeçalhos de latitude e longitude e use o [conversor de CSV para GPX](../csv-to-gpx-converter/).

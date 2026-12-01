## Como reprojetar arquivos GeoJSON

Abra um ou mais arquivos .geojson ou .json. Deixe «SRC de origem» em branco para usar o sistema de referência de coordenadas declarado em cada arquivo. Quando o arquivo não declara um SRC, é usado WGS 84. Se você já conhece o SRC de origem, pode informá-lo para aplicá-lo a todo o lote. Informe um SRC de destino, selecione «Reprojetar arquivos» e baixe um resultado individual ou o ZIP.

## Quais sistemas de coordenadas você pode usar

Escolha um código EPSG comum, como EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) ou o de uma zona UTM em WGS 84. Você também pode informar uma cadeia PROJ ou uma definição WKT compatível. A ferramenta transforma os dois primeiros valores de cada coordenada e preserva os valores de elevação ou de medida, se estiverem no arquivo. Em sistemas geográficos, informe primeiro a longitude e depois a latitude. Em sistemas projetados, informe primeiro a coordenada leste e depois a norte.

## Quando usar WGS 84 no resultado

Use EPSG:4326 para gerar GeoJSON conforme a RFC 7946, com coordenadas de longitude e latitude. Se escolher outro sistema de destino, o GeoJSON resultante inclui a declaração do SRC para uso em um SIG compatível. Os arquivos, a transformação de coordenadas e a criação do ZIP são processados no navegador.

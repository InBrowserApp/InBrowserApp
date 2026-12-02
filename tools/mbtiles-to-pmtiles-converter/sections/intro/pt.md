## Converter um arquivo MBTiles para PMTiles v3

Abra um arquivo `.mbtiles` e baixe o arquivo `.pmtiles` gerado. Antes de baixar, confira o formato e a quantidade de blocos, o intervalo de zoom e o tamanho do arquivo de saída. Teste o mapa do porto disponível como exemplo para ver como funciona a conversão. O arquivo é processado no seu dispositivo.

## Preservar os blocos do seu mapa

O conversor muda a forma como os blocos são agrupados e preserva o conteúdo e a cobertura do mapa. Ele aceita blocos vetoriais MVT e blocos raster PNG, JPEG, WebP ou AVIF. Também preserva os créditos, as informações sobre as camadas vetoriais e os demais metadados do mapa. Use um arquivo de até 128 MiB com no máximo 100.000 blocos em um único formato e níveis de zoom entre 0 e 26.

## Usar o arquivo PMTiles na web

O PMTiles armazena o índice de blocos e os dados do mapa em um único arquivo. Ferramentas de mapas como o MapLibre podem solicitar apenas os bytes dos blocos visíveis a um servidor que aceite requisições HTTP por intervalos de bytes. Abra o resultado no Visualizador de PMTiles para conferir o arquivo antes de publicá-lo.

## Como abrir um arquivo PMTiles

Selecione ou arraste um arquivo local `.pmtiles` para abrir seu mapa. O visualizador centraliza o mapa perto da posição salva no arquivo ou ajusta a visualização à sua extensão. Mova o mapa e altere o zoom para explorar os blocos. Use **Ajustar à cobertura** para voltar à área do arquivo ou teste o exemplo para ver quais camadas e atributos você pode consultar.

## O que você pode ver na prévia

O PMTiles v3 armazena os blocos de um mapa em um único arquivo. É possível visualizar blocos raster PNG, JPEG, WebP e AVIF ou consultar blocos vetoriais Mapbox (MVT) e MapLibre (MLT). O visualizador usa um estilo básico para dados vetoriais. Ative ou desative camadas para isolar um conjunto de feições e selecione uma feição para ver seus atributos.

## Como inspecionar um arquivo antes de publicá-lo

Consulte os limites geográficos, o formato dos blocos e os níveis de zoom para conferir a área e os níveis de detalhe disponíveis. O intervalo de zoom se refere ao arquivo como um todo. Algumas áreas podem ficar em branco ou ter menos níveis se seus blocos tiverem sido excluídos da exportação. O arquivo pode conter dados sem compressão ou compactados com gzip.

## Como os blocos são lidos sob demanda

O visualizador lê o índice PMTiles e busca no arquivo apenas os blocos de que precisa quando você navega pelo mapa. Assim, o mapa pode ser exibido sem carregar o arquivo inteiro na memória. Seu arquivo fica no navegador, e a prévia usa seus blocos sem solicitar um mapa base externo.

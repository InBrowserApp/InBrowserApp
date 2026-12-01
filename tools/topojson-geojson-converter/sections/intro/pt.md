## Converter TopoJSON para GeoJSON

Abra um arquivo `.topojson` ou `.json`. Exporte todos os objetos nomeados em uma única FeatureCollection do GeoJSON ou escolha um objeto para baixá-lo separadamente. O conversor reconstrói as coordenadas das feições a partir dos arcos compartilhados e aplica a transformação armazenada no TopoJSON.

## Converter GeoJSON para TopoJSON

Abra uma FeatureCollection, uma Feature ou uma geometria avulsa do GeoJSON. O conversor cria uma topologia TopoJSON com um objeto nomeado e reutiliza os arcos dos limites compartilhados. A precisão das coordenadas é preservada, e os atributos e identificadores das feições acompanham as geometrias. Geometrias com valores de coordenadas adicionais, como a elevação, compartilham arcos quando seus traçados coincidem por inteiro.

## Quando usar cada formato

O TopoJSON agrupa formas conectadas por arcos compartilhados, o que é útil em mapas com regiões vizinhas e limites em comum. O GeoJSON armazena as coordenadas de cada feição e pode ser usado em editores geográficos, ferramentas SIG e mapas web. Teste o exemplo para ver distritos adjacentes e um objeto separado com as estações.

## Visualizar e baixar o resultado

O mapa mostra uma prévia das feições com coordenadas geográficas. O download inclui toda a seleção, inclusive as feições que ficam fora da prévia do mapa. A conversão usa as coordenadas do arquivo e funciona localmente no navegador.

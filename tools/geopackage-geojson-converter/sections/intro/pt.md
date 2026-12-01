## Converter GeoPackage para GeoJSON

Abra um arquivo `.gpkg` e escolha uma camada vetorial ou uma tabela de atributos. A ferramenta mostra uma prévia das feições espaciais no mapa e prepara os dados selecionados como uma FeatureCollection do GeoJSON. Ela transforma as coordenadas compatíveis da camada em longitude e latitude em WGS 84. Os registros das tabelas de atributos são exportados como feições com geometria nula.

## Converter GeoJSON para GeoPackage

Abra um arquivo `.geojson` ou `.json` em WGS 84. Você pode usar uma FeatureCollection, uma única Feature ou uma geometria avulsa. A ferramenta cria um GeoPackage com uma camada vetorial, pronto para abrir em um SIG de desktop. O arquivo inclui geometrias, atributos e a definição do sistema de coordenadas WGS 84.

## Como as coordenadas e os atributos são armazenados

A conversão preserva a elevação quando a geometria tem uma coordenada Z. O GeoJSON exportado representa as coordenadas com longitude, latitude e, quando disponível, elevação. Objetos e listas nos atributos do GeoJSON são armazenados como texto JSON no GeoPackage. Se um campo do GeoPackage contiver dados binários, o GeoJSON os armazena como texto Base64. Nomes de atributos reservados ou em conflito são ajustados para uso como nomes de colunas no GeoPackage. Os identificadores originais das feições do GeoJSON ficam em uma coluna separada. Em camadas grandes, a prévia pode mostrar uma amostra. O download inclui toda a camada selecionada.

## Converter arquivos sem enviá-los

A conversão nos dois sentidos acontece no navegador. Teste o exemplo para explorar um GeoPackage com várias camadas ou abra seu próprio arquivo e baixe o resultado.

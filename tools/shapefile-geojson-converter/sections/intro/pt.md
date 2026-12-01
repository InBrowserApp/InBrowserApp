## Como converter um Shapefile para GeoJSON

Abra um Shapefile em ZIP ou selecione os arquivos correspondentes juntos. O arquivo `.shp` contém a geometria e o `.dbf` contém os atributos. Inclua o arquivo `.prj` para que o conversor possa reprojetar as coordenadas para WGS 84. Se o conjunto de dados incluir um arquivo `.cpg` com a codificação dos atributos de texto, selecione-o também. Sem um arquivo de projeção, as coordenadas nas faixas de longitude e latitude são interpretadas como WGS 84. Se houver várias camadas, escolha uma, confira a prévia e baixe o GeoJSON correspondente.

## Como converter GeoJSON em um Shapefile ZIP

Abra um GeoJSON com coordenadas WGS 84 na ordem longitude, latitude. Baixe o ZIP e extraia todos os arquivos na mesma pasta antes de abrir o `.shp` em um SIG. Cada camada inclui a geometria, um índice, uma tabela de atributos DBF, um arquivo de projeção WGS 84 e um arquivo de codificação UTF-8. Quando o GeoJSON contém tipos de geometria diferentes, pontos, linhas e polígonos são gravados em camadas separadas. As feições GeoJSON sem geometria são ignoradas.

## O que muda durante a conversão?

Cada camada do Shapefile usa um único tipo de geometria. O formato DBF limita os nomes de campos a 10 bytes. Nomes longos podem ser abreviados. Valores complexos de atributos GeoJSON podem mudar de representação ou ser omitidos. A exportação para Shapefile usa geometria bidimensional. Guarde o arquivo de origem se precisar dos nomes originais, de valores aninhados ou de dados de elevação. Toda a conversão acontece no seu navegador.

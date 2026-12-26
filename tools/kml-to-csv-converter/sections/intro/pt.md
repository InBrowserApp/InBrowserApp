## Como converter coordenadas do Google Earth para CSV

Abra um ficheiro KML ou KMZ e verifique as primeiras linhas. Cada coordenada ocupa uma linha. Se o ficheiro contiver vários tipos, escolha Ponto para exportar apenas marcadores ou Caminho para listar os vértices de uma rota. Transfira o CSV e abra-o no Excel ou noutra folha de cálculo. Para uma verificação visual, use o [visualizador de KML e KMZ](../kml-viewer/).

O KML indica primeiro a longitude. Por exemplo, `-122.4,37.8,12` torna-se latitude `37.8`, longitude `-122.4` e altitude `12` metros. Se a altitude faltar, fica em branco. O valor é copiado como registado, sem ajuste ao terreno ou ao modo de altitude.

## Porque aparece um marcador mais do que uma vez?

Um caminho com dez vértices produz dez linhas. O CSV mantém o nome e o caminho da pasta em cada coordenada. As colunas `placemark`, `part` e `vertex` começam em 1 para permitir recuperar a ordem original, mesmo quando os nomes se repetem. Num polígono, o anel 0 representa o exterior e os anéis 1, 2 e seguintes os buracos. A coordenada de fecho é mantida, se existir. As horas dos trajetos são associadas às coordenadas pela posição.

O CSV UTF-8 usa vírgulas e nomes de colunas fixos em inglês. O texto que possa iniciar uma fórmula de folha de cálculo recebe um apóstrofo no início. As coordenadas negativas permanecem numéricas. Para apresentar novamente as linhas, abra o CSV no [mapa de coordenadas](../csv-excel-coordinate-map/).

## Que dados são incluídos?

A conversão ocorre no navegador. Para KMZ, o conversor lê o documento KML principal, dando preferência a `doc.kml` na raiz do arquivo. Não segue ligações de rede. Estilos, imagens, descrições e atributos personalizados são omitidos. Para manter a geometria como elementos do mapa, experimente [KML para GeoJSON](../kml-geojson-converter/).

O documento KML principal pode ter até 8 MiB e 100 000 coordenadas. Os nomes, caminhos de pastas e horas repetidos estão limitados a 8 milhões de caracteres no total. Para mapas maiores, exporte pastas individuais do Google Earth.

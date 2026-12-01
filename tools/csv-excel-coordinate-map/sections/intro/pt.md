## Como mapear coordenadas de CSV e Excel

Abra um arquivo CSV, XLSX ou XLS. Coloque os cabeçalhos na primeira linha preenchida e use colunas separadas para latitude e longitude. Se o arquivo do Excel tiver várias planilhas, selecione a que deseja usar. A ferramenta reconhece cabeçalhos como `latitude` e `longitude`. Se usar outros nomes, escolha as colunas. Selecione uma coluna de rótulos para ver o nome do ponto ao consultá-lo. Se um CSV não abrir, salve-o como CSV UTF-8 no seu aplicativo de planilhas e tente novamente.

## Quais coordenadas posso colocar no mapa?

Use latitude e longitude WGS 84 em graus decimais. Por exemplo, Nova York tem latitude `40.7128` e longitude `-74.0060`. A latitude varia de −90 a 90 e a longitude de −180 a 180. Se a tabela usar X e Y, atribua X à longitude e Y à latitude. As linhas com coordenadas ausentes ou inválidas entram na contagem de Linhas ignoradas. Converta endereços ou coordenadas de leste e norte de sistemas projetados antes de usar a ferramenta.

## O que o arquivo GeoJSON contém?

Baixe os pontos exibidos como uma coleção de feições GeoJSON (FeatureCollection). As coordenadas são gravadas na ordem longitude, latitude. Cada ponto exportado inclui os valores da linha de origem como propriedades. Abra o resultado em um SIG ou em outro visualizador GeoJSON. O mapa e o processamento do arquivo funcionam no seu navegador.

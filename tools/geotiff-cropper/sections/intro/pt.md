## Recortar um GeoTIFF pela extensão geográfica

Abra um GeoTIFF (`.tif` ou `.tiff`) e arraste sobre a pré-visualização do raster para desenhar um retângulo. Se você já souber qual área precisa, insira as coordenadas oeste, sul, leste e norte. Confira a extensão de saída e as dimensões em pixels e baixe o GeoTIFF recortado. Teste o exemplo para praticar com um raster de elevação pequeno.

## Inserir coordenadas no sistema do raster

Use o sistema de referência de coordenadas exibido acima da extensão. Em um sistema geográfico como EPSG:4326, X representa a longitude e Y representa a latitude, ambas em graus. Para um raster em projeção UTM, X e Y representam as coordenadas leste e norte, em metros. A ferramenta limita o recorte à extensão do raster e inclui todos os pixels inteiros que se sobrepõem ao retângulo. A extensão de saída mostra os limites reais desses pixels.

## Preservar os dados do raster original

O arquivo recortado preserva o sistema de coordenadas, a resolução espacial, as bandas e o valor NoData do original. A compactação é sem perdas, e o resultado pode ser aberto no QGIS ou em outro SIG. A ferramenta aceita GeoTIFFs com o norte para cima e um sistema de coordenadas incorporado. Os arquivos são processados no seu navegador.

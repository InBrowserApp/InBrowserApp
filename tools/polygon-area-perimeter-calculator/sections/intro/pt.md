## Calcule a área e o perímetro usando coordenadas

Abra um arquivo GeoJSON, cole o conteúdo ou informe um par de latitude e longitude por linha em graus decimais. Na lista de texto, informe a latitude primeiro, como em `51.503, -0.127`. No GeoJSON, a ordem é longitude, latitude. Selecione **Calcular** para ver as duas medidas. A ferramenta fecha automaticamente a lista de coordenadas ligando o último ponto ao primeiro.

## Como são medidos os buracos e os conjuntos de polígonos

Os lados seguem as geodésicas mais curtas sobre o elipsoide WGS 84. Os valores de elevação são ignorados. Use anéis sem autointerseções e mantenha os buracos dentro do contorno externo. A área do polígono é a menor das duas superfícies delimitadas pelo anel externo, menos a área dos buracos. O perímetro inclui o limite externo e as bordas dos buracos. Se houver vários polígonos, a ferramenta soma as medidas de cada um. Regiões sobrepostas entram na conta de cada polígono que as contém.

## Confira o polígono no mapa e escolha as unidades

O mapa liga os vértices fornecidos para gerar uma prévia aproximada, inclusive dos contornos que cruzam o antimeridiano a 180° de longitude. O cálculo usa as coordenadas de origem. Escolha metros quadrados, quilômetros quadrados, hectares ou acres para a área e metros, quilômetros, pés ou milhas para o perímetro. Os arquivos e as coordenadas ficam no seu navegador.

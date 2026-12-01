## Como simplificar um arquivo GeoJSON

Abra um GeoJSON com coordenadas de longitude e latitude em WGS 84. Defina a porcentagem de vértices que deseja manter e aplique a simplificação. Alterne entre Original e Simplificado no mapa, compare a contagem de vértices e o tamanho dos arquivos e baixe o GeoJSON resultante. Simplificar linhas e contornos de polígonos pode agilizar o carregamento do arquivo em um mapa web.

## O que a porcentagem significa?

A porcentagem se aplica aos vértices que podem ser removidos. Com 35%, por exemplo, a ferramenta mantém cerca de 35% desses vértices. As extremidades e junções de linhas que precisam ser mantidas podem aumentar a porcentagem total. Limites compartilhados que coincidem são simplificados juntos. O processo procura preservar cada feição poligonal, embora pequenos buracos e partes de feições multipartes possam perder detalhes.

## O que o GeoJSON simplificado preserva

A ferramenta preserva os identificadores e atributos das feições e as coordenadas dos pontos. Linhas e polígonos simplificados usam longitude e latitude. Use o arquivo original se precisar da elevação dessas geometrias. Antes de usar uma porcentagem baixa, confira o resultado na escala em que pretende exibi-lo. O arquivo original, a prévia do mapa e a conversão ficam no navegador.

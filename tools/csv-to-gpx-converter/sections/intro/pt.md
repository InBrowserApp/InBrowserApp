## Como converter coordenadas de planilha para GPX

Abra um arquivo CSV ou TSV em UTF-8 ou copie células do Excel ou Google Sheets e cole aqui. Confira o separador, a opção de cabeçalho e as colunas selecionadas. Cada registro não vazio se torna um ponto na mesma ordem. A prévia mostra até cinco pontos. Baixe o arquivo GPX 1.1 completo para importá-lo em um dispositivo GPS ou aplicativo de mapas compatível.

Por exemplo, use o cabeçalho `name,lat,lon,ele` seguido de `Start,48.8583,2.2945,35`. Isso cria um ponto chamado Start a 48.8583° norte e 2.2945° leste, com elevação de 35 metros.

## Pontos de passagem, rota ou trilha?

- **Pontos de passagem** são lugares independentes, como acampamentos ou marcos topográficos.
- Uma **rota** fornece a um aplicativo de navegação uma lista ordenada de paradas. O aplicativo decide como percorrê-las.
- Uma **trilha** armazena um segmento de posições sucessivas. Use-a para um percurso registrado. O conversor não adiciona estradas ou pontos intermediários.

## Qual formato de coordenadas funciona?

Use graus decimais WGS 84. Sul e oeste são negativos. Com vírgulas decimais, separe as colunas com tabulações ou pontos e vírgulas. A coluna opcional de data e hora aceita valores como `2026-05-01T09:30:00Z`, em que Z significa UTC. Inclua um deslocamento se souber o fuso horário local. Células vazias de elevação, nome e hora são omitidas.

Confira o primeiro erro informado antes de exportar. O cabeçalho conta como linha 1. Para inspecionar o arquivo salvo, abra-o no [visualizador GPX](/pt/tools/gpx-viewer/). Para recuperar uma tabela de uma gravação existente, use [GPX para CSV](/pt/tools/gpx-to-csv-converter/).

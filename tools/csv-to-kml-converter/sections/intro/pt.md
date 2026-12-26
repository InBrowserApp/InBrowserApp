## Transforme linhas de planilha em marcadores do Google Earth

Abra um CSV ou TSV UTF-8 ou cole células do Excel ou Google Sheets. Confira separador, cabeçalhos e campos selecionados. Cada linha de dados não vazia torna-se um marcador. Apenas as colunas selecionadas são exportadas. O processamento permanece no navegador.

Use graus decimais WGS 84. Sul e oeste são negativos. Sem cabeçalhos, coloque latitude primeiro e longitude depois. Para vírgulas decimais, use tabulações ou ponto e vírgula entre colunas. Por exemplo, uma linha `48.8583,2.2945` torna-se `2.2945,48.8583` no KML porque a longitude vem primeiro no arquivo.

## Nomes, descrições e caminhos

Selecione uma coluna de nome para identificar cada ponto e uma de descrição para texto simples em seu balão de informações. A altitude é opcional e usa metros acima do nível do mar. Uma altitude em branco coloca o ponto no solo.

Escolha a opção de caminho para conectar pelo menos dois pontos na ordem das linhas. A linha segue o solo e ignora as altitudes dos pontos. Ela não segue estradas. Corrija o primeiro erro informado antes de baixar. A prévia mostra até cinco pontos, enquanto o arquivo baixado inclui todos.

Abra o arquivo salvo no Google Earth ou no [visualizador KML](../kml-viewer/). Para a conversão inversa use [KML para CSV](../kml-to-csv-converter/). Para um dispositivo GPS, experimente [CSV para GPX](../csv-to-gpx-converter/).

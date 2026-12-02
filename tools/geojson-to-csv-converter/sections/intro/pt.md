## Exportar uma tabela de atributos GeoJSON para CSV

Abra um arquivo `.geojson` ou `.json`, ou cole um objeto GeoJSON Feature ou FeatureCollection. Confira a prévia da tabela e baixe um CSV em UTF-8 com uma linha por feição. O conversor usa as chaves de `properties` como colunas. Para exportar a geometria ou os identificadores definidos no nível da feição, inclua também esses dados em `properties`.

## Preservar as colunas e os valores de todas as feições

O conversor cria uma coluna para cada propriedade, mesmo que ela apareça em apenas algumas feições. Valores ausentes e valores null ficam em células vazias. Arrays e objetos são armazenados como texto JSON em uma única célula. Textos com vírgulas, aspas ou quebras de linha são colocados entre aspas para que o CSV possa ser aberto como tabela. Identificadores numéricos com muitos dígitos mantêm todos os dígitos no CSV.

## Abrir o CSV em uma planilha ou em um SIG

Use o CSV no Excel, no LibreOffice, no QGIS ou em um script de processamento de dados. Ao abrir em uma planilha, importe as colunas de identificadores como texto para preservar todos os dígitos. A prévia mostra as primeiras linhas para uma conferência rápida. O arquivo é gerado no navegador e contém todas as linhas.

Quando o nome de uma propriedade ou um valor de texto se parece com uma fórmula de planilha, o CSV acrescenta um apóstrofo no início por padrão. Desmarque **Tratar fórmulas como texto** para exportar o texto original.

## Como converter CSV para Parquet

Solte um arquivo CSV em UTF-8 ou clique em **Escolher arquivo CSV**. O conversor detecta separadores comuns, como vírgulas, pontos e vírgulas, tabulações e barras verticais. Use o menu **Separador** para corrigir a detecção. Mantenha a opção de cabeçalho ativada para usar a primeira linha como nomes das colunas. Desative-a se essa linha contiver dados. Use o arquivo de exemplo para experimentar a conversão sem abrir seus próprios dados.

Revise os tipos das colunas e os exemplos de valores e clique em **Baixar Parquet**. O arquivo baixado está no formato Apache Parquet e usa compressão Snappy. Você pode consultá-lo com DuckDB ou lê-lo em Python com pandas e PyArrow. O Parquet armazena os dados por coluna. Assim, as ferramentas de análise podem ler apenas as colunas necessárias para cada consulta.

## Tipos das colunas e zeros à esquerda

O formato CSV armazena valores como texto. O conversor verifica todas as linhas de dados e sugere um tipo Parquet para cada coluna. Os tipos disponíveis são texto, inteiro de 64 bits com sinal, número de ponto flutuante de precisão dupla, booleano (`true` ou `false`) e data no formato ISO (`YYYY-MM-DD`). Campos vazios e células ausentes são gravados como `null`. Você pode mudar uma coluna para **Texto** ou para outro tipo disponível que aceite seus valores.

Sequências de dígitos com zeros à esquerda recebem o tipo **Texto** por padrão. Mantenha esse tipo para CEPs, códigos de produtos e identificadores de clientes, para que valores como `00123` fiquem intactos. Como inteiro, o mesmo valor é gravado como `123`. Números de precisão dupla podem arredondar valores decimais. Se for importante manter a representação original, conserve esses valores como **Texto**.

## Processamento local e conversão de Parquet para CSV

O navegador lê e converte o arquivo em segundo plano. Nada é enviado. O tamanho máximo do arquivo depende da memória disponível no navegador. Abra o Visualizador de Parquet pelo link para conferir o esquema do arquivo gerado, navegar pelas linhas ou exportar o Parquet completo como CSV.

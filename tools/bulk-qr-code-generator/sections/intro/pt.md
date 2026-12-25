## Como gerar QR Codes a partir de uma lista ou planilha

Cole um link, número de ingresso ou número de patrimônio por linha. Para dar nome aos arquivos, copie duas colunas de uma só vez no Excel ou no Planilhas Google. Coloque o nome do arquivo na primeira coluna e o conteúdo do QR Code na segunda. Deixe de fora a linha de cabeçalho. A tabulação entre as duas células separa o nome do valor.

Por exemplo, se a primeira linha contiver `Desk 7` e `https://example.org/7`, o primeiro arquivo PNG será `001-Desk 7.png`. Ao ler o código, você verá apenas a URL. Se você colar uma única coluna de valores, os arquivos receberão nomes como `001.png`. A numeração diferencia os arquivos mesmo quando os nomes se repetem. O gerador ignora linhas em branco e substitui caracteres que podem causar problemas nos nomes dos arquivos.

## Qual formato escolher, PNG ou SVG?

As imagens PNG têm 768 × 768 pixels e funcionam bem em documentos e apresentações. Escolha SVG para redimensionar os códigos para impressão sem perder a nitidez das bordas. Mantenha a margem branca ao redor de cada código. Para imprimir uma folha com legendas, use a ferramenta [Etiquetas com códigos de barras e QR em lote](/pt/tools/bulk-barcode-label-generator/).

## Confira os códigos antes de compartilhar

Os QR Codes são estáticos. O navegador codifica o texto diretamente, sem abrir links nem criar redirecionamentos. Para alterar o endereço codificado, é preciso gerar uma nova imagem. Qualquer pessoa com acesso à imagem pode ler o conteúdo.

Para limitar o uso de memória, cada lote aceita até 500 linhas. Use uma linha por valor, sem tabulações no conteúdo. Com o nível M de correção de erros, o limite é de 2.331 bytes por código. Cada caractere fora do conjunto ASCII pode ocupar vários bytes em UTF-8. Valores mais curtos geram códigos menos densos. Antes de imprimir o lote inteiro, teste algumas imagens no tamanho final com o [Leitor de QR Code](/pt/tools/qr-code-reader/).

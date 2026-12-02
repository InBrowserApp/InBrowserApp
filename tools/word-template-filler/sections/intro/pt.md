## Como preencher um modelo do Word com dados de um CSV

No documento do Word, digite um marcador de posição como `{{Name}}` onde o valor deve aparecer. No CSV, use `Name` como cabeçalho da coluna e preencha uma linha para cada destinatário. Selecione o **Modelo do Word** e os **Dados do CSV**. Em seguida, escolha **Gerar arquivos do Word** e **Baixar ZIP**.

Por exemplo, digite `Parabéns, {{Name}}!` em um modelo de certificado. Com `Name` como cabeçalho e uma linha para `Alex` e outra para `Mina`, você gera dois arquivos do Word com os respectivos nomes. Os arquivos são numerados conforme a ordem das linhas do CSV.

## Preparar o modelo e os dados

Salve o modelo como um DOCX sem criptografia. Você pode colocar marcadores de posição de texto em parágrafos, tabelas, cabeçalhos e rodapés. O texto inserido mantém a formatação do marcador, que você pode definir antes no Word.

Use a primeira linha do CSV para os nomes das colunas e dê um nome diferente a cada uma. Respeite as letras maiúsculas e minúsculas e os espaços de cada marcador, como em `{{First name}}`. Você pode manter as colunas extras no CSV. Células vazias deixam os campos correspondentes em branco. Salve as planilhas como CSV em UTF-8 para preservar caracteres acentuados e não latinos. Valores de texto como `00123` mantêm os zeros à esquerda.

## Abrir e conferir os documentos gerados

Extraia o conteúdo do ZIP e confira um dos arquivos DOCX antes de enviar os demais. O modelo, os dados e os arquivos gerados ficam no navegador. Abra um resultado no [Visualizador do Microsoft Word](../microsoft-word-viewer/) ou use [Comparar documentos do Word](../compare-word-documents/) para conferir as diferenças de texto entre dois arquivos.

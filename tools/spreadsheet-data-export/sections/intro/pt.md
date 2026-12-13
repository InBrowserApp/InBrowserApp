## Exporte uma planilha para um formato portátil

Abra um arquivo local .xlsx, .xlsm, .xltx ou .xltm ou .numbers ou solte-o no exportador. Escolha uma planilha pelo nome original, incluindo as planilhas ocultas, e selecione CSV, TSV, JSON ou Markdown. Visualize o resultado, copie-o ou baixe um arquivo UTF-8 com um nome baseado na pasta de trabalho e na planilha. Substituir ou fechar o arquivo cancela o trabalho pendente e remove os resultados anteriores disponíveis para download. O Visualizador de planilhas também oferece a ação Exportar planilha para a planilha atual.

O intervalo de células padrão é o menor retângulo que contém valores salvos ou fórmulas. As células e linhas vazias dentro desse retângulo permanecem no resultado. Você pode inserir outro intervalo, como A1:D20, e escolher Aplicar intervalo. Uma planilha vazia gera um arquivo de texto vazio ou um array JSON vazio, a menos que você escolha um intervalo explicitamente.

## Converter Apple Numbers em CSV

Abra um arquivo `.numbers` não criptografado do Numbers 3 ou posterior. Cada tabela aparece separadamente com o nome da planilha e da tabela. Por exemplo, uma planilha de orçamento com tabelas de receitas e despesas gera dois arquivos CSV quando você baixa todas as tabelas em um ZIP. Para copiar uma tabela, escolha-a na lista e mantenha CSV selecionado. Você também pode inserir um intervalo menor, como `A1:D20`.

Datas formatadas incluem a hora. Durações são expressas em dias, portanto 12 horas equivalem a 0,5 dia. As fórmulas usam resultados salvos. O CSV não inclui o layout original, gráficos nem estilos. Para manter várias tabelas juntas em uma pasta de trabalho, use o [conversor de Numbers para Excel](../numbers-to-xlsx-converter/).

## Exporte todas as planilhas do Excel para CSV em um ZIP

Abra uma pasta de trabalho com várias planilhas e escolha **Baixar todas as planilhas em CSV (ZIP)**. O ZIP contém um CSV por planilha, com o nome da aba. Por exemplo, uma pasta de trabalho com as abas January e February gera `January.csv` e `February.csv` em um único download. Caracteres inválidos em nomes de arquivo são substituídos e nomes iguais recebem um número.

O arquivo ZIP inclui as planilhas ocultas e vazias. Cada CSV usa o intervalo de dados padrão da planilha, com valores de células formatados e texto em UTF-8. Para exportar apenas parte de uma planilha ou escolher outro formato ou modo de valores, use os controles de exportação dessa planilha.

## Escolha como os valores e cabeçalhos são representados

O texto formatado segue os formatos numéricos compatíveis, preservando a exibição de datas e os formatos numéricos com zeros à esquerda quando disponíveis. Os formatos que dependem da configuração regional podem diferir do Excel. Os valores armazenados preservam números e booleanos; as datas permanecem como números de série da pasta de trabalho, sem receber um fuso horário. As células de texto mantêm seu texto nos dois modos. As fórmulas usam seus resultados salvos sem recálculo. Quando não há resultado salvo, a célula fica em branco e um aviso aparece na interface. Os erros da planilha permanecem como strings legíveis, como #DIV/0!.

CSV e TSV colocam entre aspas os campos que contêm separadores, aspas ou quebras de linha. JSON é um array que contém um array por linha: a primeira linha permanece nos dados, cabeçalhos duplicados ou vazios não se tornam chaves de objetos e células vazias usam null. Markdown pode tratar a primeira linha como cabeçalho ou adicionar um cabeçalho vazio acima de todas as linhas de dados. A pontuação do Markdown, HTML, barras verticais e quebras de linha nas células recebem escape ou são representados de forma segura. Importe as colunas como texto quando precisar preservar IDs como `00123` ou strings que começam com `=`. Os downloads usam UTF-8 sem marca de ordem de bytes; escolha UTF-8 ao importar em outro aplicativo.

## Processamento local e compatibilidade

Sua pasta de trabalho permanece neste navegador e não é enviada nem salva pela ferramenta. Macros e scripts não são executados, e conexões com dados externos não são atualizadas. Linhas e colunas ocultas são incluídas no intervalo selecionado. Células mescladas não são expandidas para repetir valores. Gráficos, imagens, comentários e estilos da pasta de trabalho não fazem parte desses formatos de texto.

Pastas de trabalho criptografadas, danificadas ou não compatíveis apresentam uma mensagem de erro clara. Exportações grandes podem exceder a memória disponível do navegador. Esta ferramenta exporta dados salvos; ela não edita a pasta de trabalho nem garante que outro aplicativo de planilhas interprete os campos de texto simples da mesma forma.

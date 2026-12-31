## Abra um baralho do Anki em uma planilha

Escolha um **baralho do Anki (.apkg)** para conferir as notas. Baixe o arquivo CSV e importe-o no Excel, no Planilhas Google ou no LibreOffice Calc com codificação UTF-8 e vírgula como separador. Na importação, defina o formato das colunas como texto para manter os zeros à esquerda e evitar a conversão automática em datas.

Por padrão, o conversor extrai o texto do HTML. Por exemplo, `<b>Paris</b>` vira **Paris**. Selecione **Manter o HTML original** para preservar a marcação salva. Nenhum dos dois modos abre links externos ou baixa imagens.

## Por que pode haver menos linhas do que cartões?

O Anki armazena as informações em notas e gera cartões a partir de modelos. Uma nota com **Paris** e **França** pode gerar dois cartões para você praticar nos dois sentidos. Mesmo assim, ela ocupa uma única linha no CSV.

O CSV usa os cabeçalhos `Field 1`, `Field 2` e assim por diante, na ordem em que os campos foram salvos. A última coluna é `Tags`. Os dois primeiros campos costumam corresponder à frente e ao verso, mas tipos de nota personalizados podem usar outros campos. As linhas mais curtas são completadas com células vazias. As etiquetas são separadas por espaços. Os marcadores de omissão de palavras permanecem no texto. Um apóstrofo no início protege as células que a planilha poderia interpretar como fórmulas.

## O que o CSV inclui?

O conversor lê pacotes de baralhos nos formatos atuais e antigos. Ele deixa de fora os arquivos de mídia, os modelos de cartão, a associação dos cartões aos baralhos e o histórico de revisões. Os campos podem manter referências à mídia, como nomes de arquivos de áudio. Guarde o baralho original como cópia de segurança.

O arquivo pode ter até 200 MiB e o banco de dados descompactado, até 32 MiB, com no máximo 50.000 notas. Uma única nota muito grande ou uma tabela com muitas colunas também pode ultrapassar os limites. Se necessário, exporte baralhos menores, um de cada vez, sem arquivos de mídia.

Use o [editor de CSV](../csv-editor/) para renomear as colunas ou [converta o CSV para Anki](../csv-to-anki-converter/) para criar um novo baralho com cartões de frente e verso.

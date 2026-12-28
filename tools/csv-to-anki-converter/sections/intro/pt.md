## Como transformar uma planilha em um baralho Anki

Copie duas colunas do Excel ou Google Sheets e cole aqui. A primeira vira a frente de cada cartão e a segunda, o verso. Você também pode abrir um CSV ou TSV em UTF-8. Se a primeira linha contiver nomes de colunas, selecione a opção para ignorá-la.

Por exemplo, `Capital of Japan?,Tokyo` cria um cartão que pergunta a capital do Japão e revela Tóquio. Em um arquivo separado por vírgulas, coloque entre aspas duplas um campo que contenha vírgula, como em `"Paris, France",Europe`. Para incluir uma quebra de linha em um campo, coloque todo o campo entre aspas. Confira a prévia antes de baixar.

## Importe o arquivo .apkg

Nomeie o baralho e baixe o pacote. Abra-o no Anki ou escolha **Arquivo → Importar** no Anki Desktop. O pacote contém um cartão básico por linha de dados. A frente e o verso já estão associados, então não é preciso escolher um separador no Anki.

Cada novo download cria um conjunto separado de notas. Importar pacotes recém-gerados com o mesmo conteúdo pode criar duplicatas. Este conversor aceita apenas texto simples. Ele não incorpora mídia, renderiza HTML nem cria cartões inversos. Limite a entrada a 256 KiB e 5000 cartões.

Para escolher duas colunas de uma tabela maior, use o [editor CSV](../csv-editor/). Para estudar imediatamente no navegador, experimente o [criador de cartões](../flashcard-maker/).

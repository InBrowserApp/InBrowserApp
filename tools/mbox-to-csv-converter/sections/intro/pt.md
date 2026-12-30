## Exportar uma caixa de correio para uma planilha

Escolha um arquivo MBOX para criar um índice pesquisável dos seus e-mails. A prévia mostra até dez mensagens. Baixe o CSV para filtrar toda a caixa de correio por remetente ou encontrar todas as respostas com um determinado assunto. Cada mensagem ocupa uma linha na ordem do arquivo, mesmo quando várias pertencem à mesma conversa.

- **Gmail:** Extraia o arquivo do Google Takeout e escolha um arquivo `.mbox` na pasta Mail.
- **Thunderbird:** Para uma pasta MBOX, selecione o arquivo chamado, por exemplo, `Inbox`. O `Inbox.msf` correspondente é apenas um índice.
- **Apple Mail:** Abra a pasta `.mbox` exportada e escolha o arquivo chamado `mbox`.

## O que o CSV contém

Os cinco nomes de coluna permanecem iguais em todos os idiomas. `Date` mantém o texto do cabeçalho e seu fuso horário. `From` e `To` contêm nomes e endereços. `Subject` contém o assunto decodificado, e `Message-ID` pode ajudar a identificar cópias do mesmo e-mail. Valores ausentes ficam em branco. Por exemplo, uma mensagem enviada a duas pessoas tem ambos os destinatários em uma única célula.

Importe o arquivo como UTF-8 usando vírgula como separador. Escolha colunas de texto para preservar as datas como foram escritas. Um apóstrofo protege o texto que poderia ser interpretado como fórmula de planilha. O CSV ainda pode revelar endereços e assuntos privados.

Compare a contagem com o número de mensagens individuais no aplicativo de e-mail. Separadores danificados podem ocultar mensagens. O conversor lê até 64 KiB de cabeçalhos por mensagem.

Corpos de mensagens e anexos são excluídos. Para ler o e-mail completo, use o [visualizador de MBOX](../mbox-viewer/). Para arquivos EML, EMLX ou MSG separados, use o [conversor de e-mail para CSV](../email-to-csv-converter/).

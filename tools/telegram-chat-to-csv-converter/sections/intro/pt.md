## Como exportar uma conversa do Telegram para CSV?

No Telegram Desktop, abra a conversa, use o menu de três pontos e escolha **Exportar histórico do chat**. Selecione JSON como formato. Você pode desmarcar mídias se precisar apenas do texto. Ao terminar a exportação, abra `result.json` aqui.

Se a exportação da conta contiver várias conversas em `chats.list`, escolha uma. A prévia e o download incluem apenas essa conversa. Abra o arquivo UTF-8 no [editor CSV](/pt/tools/csv-editor/) ou [converta o CSV para Excel](/pt/tools/csv-to-xlsx-converter/).

## O que cada linha contém?

Uma mensagem pode conter texto simples e trechos formatados. Por exemplo, `["Meet at ", {"type":"bold","text":"10"}]` vira `Meet at 10` em uma célula. O CSV mantém quebras de linha e texto visível de links. Ele omite a formatação e nunca baixa arquivos vinculados.

Cada linha inclui IDs da conversa e mensagem, data original, remetente, texto e eventual ID de resposta ou caminho de mídia. Eventos de serviço registram o autor e a ação. Uma foto sem legenda pode ter caminho, mas nenhum texto. As datas permanecem como exportadas, sem conversão de fuso horário.

## Por que alguns registros são ignorados?

Entradas sem ID de mensagem ou data, ou com tipo não reconhecido, são ignoradas. A planilha exclui a agenda de contatos da conta, mas nomes, IDs e caminhos ainda podem identificar pessoas. [Oculte colunas sensíveis](/pt/tools/csv-column-redactor/) antes de compartilhar. Valores que poderiam ser executados como fórmulas recebem um apóstrofo inicial.

## Exportar uma conversa do WhatsApp para Excel ou Google Sheets

No Android, abra uma conversa individual ou em grupo, toque no menu de três pontos e escolha **Mais → Exportar conversa**. No iPhone, toque no nome do contato ou do grupo no topo da conversa e escolha **Exportar conversa**. Escolha **Sem mídia** se precisar só das mensagens e salve o arquivo em um local fácil de encontrar. Consulte a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/1180414079177245/) para ver as etapas da exportação.

Confira a prévia e baixe o CSV. No Excel, use **Dados → De Texto/CSV**, selecione UTF-8 e vírgula como delimitador. No Google Sheets, importe o CSV como arquivo. Importe as colunas de remetente e mensagem como texto para preservar números de telefone e zeros iniciais.

## O que cada linha contém

O CSV usa quatro cabeçalhos fixos. Uma mensagem de Alex às 09:30 de 14 de maio de 2026 produz estes valores.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Os horários seguem a hora local registrada no arquivo exportado. A opção de escolher a ordem do dia e do mês só aparece quando as datas do arquivo não permitem determinar essa ordem. Por exemplo, `04/05/2026` pode ser 4 de maio ou 5 de abril. Nesse caso, escolha o formato usado no celular antes de baixar o CSV. Compare as primeiras linhas com a conversa original.

Quebras de linha dentro de uma mensagem permanecem em uma célula. Avisos do sistema sem remetente deixam essa célula vazia. Um apóstrofo é adicionado ao início de texto que poderia iniciar uma fórmula. Use o [editor de CSV](../csv-editor/) para conferir as linhas ou [ocultar colunas](../csv-column-redactor/) antes de compartilhar.

## Quais arquivos posso converter?

Processe uma conversa exportada por vez. Um ZIP pode conter mídia, mas o conversor lê apenas o texto da conversa. Referências a anexos permanecem como texto. Ele não abre backups criptografados nem recupera mensagens excluídas. Formatos incomuns de data e hora e cabeçalhos de mensagens colados podem afetar o agrupamento das linhas.

A conversão ocorre no navegador. O arquivo baixado pode conter mensagens privadas e números de telefone. Para pesquisar na conversa ou imprimir um trecho, abra o [visualizador de conversas do WhatsApp](../whatsapp-chat-viewer/).

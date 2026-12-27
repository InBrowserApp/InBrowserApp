## Como exportar mensagens do Android para uma planilha

Escolha o **XML de mensagens** criado pelo SMS Backup & Restore da SyncTech. Se o backup estiver compactado, extraia o XML primeiro. Registros de chamadas, bancos de dados do telefone e capturas de tela usam outros formatos. A ferramenta lê um arquivo XML local em UTF-8 de até 64 MiB e 100.000 mensagens.

Confira a prévia e baixe o CSV. Importe-o como UTF-8 com vírgula como separador. Defina as colunas de telefone e carimbo de data e hora como **texto** para preservar zeros iniciais, sinais de mais e números longos. Você também pode abri-lo no [editor CSV](/pt/tools/csv-editor/).

## O que cada linha contém?

O conversor segue as [definições de campos XML da SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Cada SMS ou MMS vira uma linha na ordem do arquivo. Mensagens repetidas são mantidas.

- `date_ms` é o carimbo original em milissegundos. Por exemplo, `1704067200000` vira `2024-01-01T00:00:00.000Z` em `date_utc`.
- `kind` distingue SMS de MMS. `box` usa o código da caixa Android: 1 para recebidas, 2 para enviadas e 3 para rascunhos. `read` usa 1 para lida e 0 para não lida.
- `address` e `contact_name` vêm do backup. Nomes podem estar ausentes. Para MMS em grupo, use as colunas separadas de remetente e destinatários. Os nomes podem não corresponder aos endereços por posição.

## Por que um MMS pode não ter texto?

O conversor une partes de texto simples com quebras de linha. Um MMS só com foto ainda gera uma linha com corpo vazio. Dados de mídia e apresentação são excluídos. Para backups grandes, crie um backup menor sem mídia ou selecione menos conversas.

O processamento permanece no navegador. Um apóstrofo protetor é adicionado às células que possam ser interpretadas como fórmulas de planilha. Guarde o XML original para restauração e proteja o CSV baixado como as mensagens originais.

## Como consultar um backup do histórico de chamadas do Android

Ao fazer um backup no **SMS Backup & Restore** da SyncTech, inclua o registro de chamadas. Copie o XML do registro para este dispositivo e abra o arquivo aqui. Se estiver em um ZIP, extraia o conteúdo primeiro. Escolha um arquivo XML em UTF-8 de até 32 MiB com no máximo 100000 chamadas. Para o arquivo separado de mensagens, use o [conversor de backup de SMS para CSV](/pt/tools/sms-backup-to-csv-converter/).

## Como encontrar chamadas perdidas ou ver o tempo total ao telefone

As chamadas mais recentes aparecem primeiro. Busque pelo nome do contato ou número de telefone e selecione um tipo de chamada. Por exemplo, escolha “Perdidas” para conferir as ligações de um número que você não atendeu. As chamadas recusadas e as bloqueadas ficam em categorias separadas. Em backups antigos, o campo de um número oculto pode estar em branco ou exibir um código negativo.

A contagem e a duração total abrangem todos os resultados, inclusive registros repetidos. A duração é exibida em horas, minutos e segundos. Duas chamadas efetuadas de 90 e 45 segundos somam `00:02:15`. O cálculo usa as durações registradas sem aplicar as regras de cobrança da operadora. Os horários são exibidos em UTC, por isso a data pode ser diferente da que aparece no celular.

## Como exportar o registro de chamadas para uma planilha

Baixe a lista filtrada como CSV em UTF-8. Cada linha inclui data e hora em UTC, horário Unix original em milissegundos, número, nome do contato, tipo de chamada e respectivo código, duração em segundos e, quando disponível, o código de apresentação do identificador de chamadas. Os identificadores do chip SIM e os dígitos inseridos após a discagem ficam de fora. Para conferir os campos de origem, consulte as [definições dos campos XML da SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/).

Importe os números de telefone como texto para preservar os zeros à esquerda. Um apóstrofo protege as células que poderiam ser interpretadas como fórmulas, inclusive os números que começam com o sinal de mais. Todo o processamento ocorre neste navegador. Mantenha o arquivo baixado em sigilo ou [oculte os dados das colunas sensíveis](/pt/tools/csv-column-redactor/) antes de compartilhá-lo.

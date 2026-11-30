## Combinar arquivos de calendário ICS

Adicione um ou mais arquivos `.ics` do Google Agenda, Calendário da Apple, Outlook ou outro aplicativo de calendário. Confira a quantidade de itens em cada arquivo e baixe um único ICS mesclado. Se o aplicativo exportou um ZIP, extraia o conteúdo antes de selecionar os arquivos de calendário. Teste os arquivos de exemplo para ver como a versão mais recente de um evento substitui a de uma exportação anterior.

## Como são tratados os eventos duplicados e as atualizações

Os eventos são comparados pelo identificador (UID). Para eventos recorrentes, também é considerado o identificador da ocorrência editada. A versão com o maior número de revisão é mantida. Se os números de revisão forem iguais, prevalece a cópia com a data de modificação ou o carimbo de data e hora mais recente. Se tudo coincidir, fica a primeira cópia na ordem dos arquivos. Eventos com o mesmo título podem permanecer separados. Uma ocorrência editada é preservada separadamente do registro da série.

## Preservar as datas e os horários do calendário

O novo calendário mantém as datas de eventos de dia inteiro, as regras de recorrência, as ocorrências editadas, os lembretes e as definições de fuso horário incorporadas que os itens usam. Se dois itens mantidos dependerem de definições conflitantes para o mesmo fuso, remova um dos arquivos em conflito antes de baixar o resultado. Assim, os eventos mantêm seus horários locais.

## Importar o calendário mesclado

No Google Agenda, use **Configurações → Importar e exportar**. No Calendário da Apple, use **Arquivo → Importar**. Para conferir antes o calendário mesclado, abra-o no [Visualizador de arquivos ICS](../ics-calendar-viewer/). A ferramenta cria um novo arquivo no seu dispositivo, preservando os calendários de origem.

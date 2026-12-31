## Crie um calendário de aniversários com seus contatos

Exporte sua lista de contatos para um arquivo **vCard (.vcf)**. Abra o arquivo aqui e confira os aniversários em ordem de mês e dia. Desmarque quem você quer deixar de fora e baixe o arquivo ICS. Para cada contato selecionado, o calendário terá um evento anual de dia inteiro que mantém seu horário livre.

Por exemplo, se Alex faz aniversário em 5 de março, o evento se repete em 5 de março de cada ano. O calendário inclui o nome de exibição do contato e o dia e o mês de nascimento. Ficam de fora o ano de nascimento, a idade, os números de telefone, os endereços de e-mail e as notas.

## Quais datas de nascimento são reconhecidas?

O conversor lê o primeiro campo **BDAY** de cada contato. Ele aceita datas como `1990-03-05` e `19900305` e datas sem ano como `--0305` ou `--03-05`. Se não houver nome de exibição, o conversor usa o nome e o sobrenome. Contatos sem nome ou sem data de nascimento válida são ignorados. As fichas duplicadas ficam separadas.

A série começa no ano atual. Para 29 de fevereiro, a série começa no primeiro ano bissexto a contar do ano atual e só se repete em anos bissextos. A data não é transferida para 28 de fevereiro nem para 1º de março.

## Importe os aniversários para seu calendário

Importe o arquivo baixado no Google Agenda, no Calendário da Apple ou no Outlook. Usar um calendário separado para os aniversários facilita a substituição da lista mais tarde. Importar o arquivo duas vezes pode criar duplicatas. As notificações dependem das configurações do calendário.

O calendário reflete os dados dos contatos no momento da conversão. Alterações posteriores nos contatos não atualizam o calendário. Você pode conferir o arquivo no [visualizador de calendários ICS](../ics-calendar-viewer/) ou [combinar arquivos VCF](../vcf-merger/) antes da conversão.

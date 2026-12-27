## Listar todas as datas entre duas datas

Escolha as datas inicial e final. Mantenha **Dias** com intervalo **1** para obter cada dia de calendário, ou escolha **Semanas** e introduza **2** para uma frequência de duas em duas semanas a partir da primeira data. A data final só aparece se corresponder à frequência. Para listar apenas dias úteis ou fins de semana, selecione os dias correspondentes.

Por exemplo, de sexta-feira `2026-05-01` a terça-feira `2026-05-05`, **Segunda a sexta** devolve 1, 4 e 5 de maio. Os feriados são incluídos. Para contar dias úteis excluindo feriados específicos, use a [calculadora de dias úteis](../business-days-calculator/).

## O que acontece nos dias 29, 30 ou 31?

As datas mensais seguem o dia original do mês. Uma lista iniciada em `2024-01-31` continua com `2024-02-29`, `2024-03-31` e `2024-04-30`. Se começar a 30 de abril, segue-se 30 de maio, embora 30 de abril seja o último dia desse mês. Para regras de calendário mais complexas, experimente o [testador de RRULE](../rrule-tester/).

## Colar datas no Excel ou Google Sheets

O formato predefinido `YYYY-MM-DD` mantém os anos, meses e dias por ordem quando ordenados como texto. Uma data como `03/04/2026` pode significar 4 de março ou 3 de abril, conforme as definições regionais. Formate a coluna de destino como texto antes de colar para preservar a apresentação exata.

Adicione a coluna do dia para colocar o nome do dia após uma tabulação. Copie a lista ou descarregue um ficheiro de texto UTF-8 com uma linha por data. As listas podem conter até 10.000 datas. As datas seguem os anos bissextos gregorianos e não mudam com a hora de verão.

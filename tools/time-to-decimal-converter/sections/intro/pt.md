## Convertendo apontamentos em horas decimais

Cole uma duração por linha. Você pode misturar horas e minutos, horas com segundos e horas decimais na mesma coluna. Copie uma coluna de resultados de volta para a planilha. Linhas vazias permanecem no lugar e cada linha é convertida separadamente.

Por exemplo, **7:30 são 7,5 horas** porque 30 minutos são meia hora. Digitar 7,30 como decimal significa 7 horas e 18 minutos. Os dois-pontos separam unidades de tempo; o separador decimal indica uma fração de hora.

## Como converter nos dois sentidos

- **Tempo para decimal**: divida minutos por 60 e segundos por 3.600 e some ambos às horas. Para `2:15:36`, o resultado é `2 + 15/60 + 36/3600 = 2,26` horas.
- **Decimal para tempo**: multiplique por 3.600 e arredonde para o segundo mais próximo. Para 7,25 horas, 26.100 segundos tornam-se `7:15:00`.
- **Turnos longos e correções**: `27:15` resulta em 27,25 horas. Uma dedução de `-0:30` resulta em −0,5 hora. Em planilhas, use o formato de tempo decorrido `[h]:mm:ss` para mostrar mais de 24 horas.

## Arredondamento para faturamento e folha

A coluna decimal usa até o número de casas selecionado. Quatro casas preservam segundos inteiros na conversão de volta. Com duas, um minuto é arredondado para 0,02 hora, que convertido de volta resulta em 72 segundos. A coluna de tempo sempre usa a entrada original.

Para um total, use o [somador de tempo](/pt/tools/time-adder/) antes de arredondar. Para horários de início e fim com intervalos, use a [calculadora de horas trabalhadas](/pt/tools/work-hours-calculator/).

## Quanto tempo de inatividade uma disponibilidade de 99,9% permite?

Um acordo de nível de serviço (SLA) pode prometer 99,9% de disponibilidade. Para um serviço contínuo, restam 0,1% do período de medição para interrupções. Isso equivale a **43 minutos e 12 segundos** em 30 dias e **44 minutos e 38,4 segundos** em 31 dias. Use o número de dias do acordo, incluindo 366 em ano bissexto.

## Compare um incidente com sua meta

Escolha uma opção ou informe uma porcentagem e o número de dias. Para calcular a disponibilidade real, some os minutos de interrupção, contando incidentes sobrepostos apenas uma vez. Por exemplo, 45 minutos de inatividade em 30 dias resultam em aproximadamente 99,89583% de disponibilidade, **1 minuto e 48 segundos acima** do limite para uma meta de 99,9%.

- Inatividade permitida em minutos = dias × 1.440 × (1 − porcentagem da meta / 100).
- Disponibilidade real (%) = 100 × (1 − minutos de inatividade / total de minutos).

Some as durações com a [calculadora de tempo](../time-adder/). Divida os segundos por 60 para obter minutos. Deixe o campo de inatividade vazio para comparar metas sem registrar um incidente.

## O que conta como inatividade?

O cálculo pressupõe funcionamento contínuo 24 horas por dia. Verifique como o fornecedor trata manutenção programada, interrupções parciais e períodos excluídos. Um acordo baseado em solicitações bem-sucedidas exige a contagem de solicitações. Para prazos que contam apenas no expediente, use a [calculadora de horas úteis](../business-hours-calculator/).

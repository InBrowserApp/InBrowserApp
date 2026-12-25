## Quantos caracteres cabem em um SMS?

Cole um rascunho para ver a codificação e o número estimado de segmentos. Um celular pode mostrar vários segmentos como uma mensagem, enquanto o provedor pode cobrar por cada segmento.

| Codificação      | Um SMS | Cada segmento de um SMS mais longo |
| ---------------- | -----: | ---------------------------------: |
| GSM-7            |    160 |                                153 |
| Unicode (UTF-16) |     70 |                                 67 |

Os limites são em unidades codificadas. Uma mensagem mais longa precisa de um cabeçalho em cada segmento para o celular reunir as partes. Por exemplo, 161 letras inglesas simples ocupam dois segmentos, deixando 145 unidades no segundo.

## Por que um emoji ou uma aspas curva muda a contagem

A maioria das letras inglesas, dígitos e espaços usa uma unidade GSM-7. Caracteres de extensão como `€`, `^`, `{` e `}` usam duas. Após 159 repetições de `A`, `€` exige dois segmentos.

Um caractere fora do GSM-7 muda todo o rascunho para Unicode. Por exemplo, trocar o apóstrofo reto por `’` em uma mensagem inglesa de 80 caracteres pode transformá-la em dois segmentos. Cada caractere chinês em `你好` usa uma unidade UTF-16. O emoji 🙂 usa duas, e um emoji combinado pode usar mais.

Selecione um caractere listado para encontrar sua primeira ocorrência. O contador mostra até seis exemplos distintos. Para espaços ocultos, use o [Verificador de caracteres invisíveis Unicode](/pt/tools/unicode-invisible-character-checker/).

## O que a estimativa inclui

O contador mantém juntos caracteres de duas unidades e conta cada quebra de linha do editor uma vez. Ele usa o alfabeto GSM padrão e conta Unicode em unidades UTF-16, distribuindo um ponto de código por vez. Provedores podem tratar emojis combinados de outra forma, substituir pontuação, adicionar texto de cancelamento ou usar outros cabeçalhos. Confira a mensagem final com o provedor antes de um envio em massa.

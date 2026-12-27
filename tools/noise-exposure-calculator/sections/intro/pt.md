## Que exposição ao ruído corresponde a 100%?

Quatro horas a **85 dBA** contribuem com **50%** da dose diária recomendada. Uma hora a **91 dBA** acrescenta mais **50%**. No conjunto, essas cinco horas atingem **100%**, o equivalente a **85 dBA durante oito horas** segundo a regra de 3 dB do NIOSH.

Introduza o nível sonoro representativo com ponderação A e o tempo de cada tarefa sucessiva. Para 90 minutos, introduza 1 hora e 30 minutos. Deixe vazio o campo de tempo que não utilizar. Adicione até 20 períodos que totalizem, no máximo, 24 horas. Se as máquinas funcionarem em simultâneo, use o nível combinado na posição do trabalhador durante esse período. A [calculadora de decibéis](../decibel-calculator/) permite combinar fontes independentes simultâneas.

## Como se calcula a dose diária de ruído

O [limite de exposição recomendado pelo NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) é de 85 dBA durante oito horas. Cada aumento de 3 dB reduz para metade o tempo que contribui com a mesma dose. Por exemplo, duas horas a 88 dBA contribuem tanto como quatro horas a 85 dBA.

Para um nível L em dBA, o tempo de referência em horas é `T = 8 × 2^((85 − L) / 3)`. Divida cada duração em horas pelo respetivo tempo de referência e some as frações para obter D. A dose diária é `100 × D` por cento. A média ponderada de oito horas em dBA é `85 + 3 × log₂(D)`. Apenas os resultados apresentados são arredondados.

## Que medições devo usar?

Use medições calibradas na posição do ouvido. As [definições do dosímetro do NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) estabelecem um limiar de 80 dBA. Omita os períodos estáveis abaixo de 80 dBA. Para ruído flutuante, especialmente em torno desse limiar, use um dosímetro pessoal. Uma única medição pontual pode falhar intervalos ruidosos.

Esta estimativa abrange apenas os períodos introduzidos. Não permite avaliar ruído impulsivo, ter em conta o ajuste dos protetores auditivos nem certificar o cumprimento das normas laborais. Uma dose inferior a 100% não garante proteção contra a perda auditiva. Outras normas podem utilizar um limiar ou uma taxa de troca diferentes.

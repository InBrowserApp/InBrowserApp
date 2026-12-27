## Como encontrar o módulo de uma engrenagem reta

Conte os dentes da engrenagem 1 e selecione **Diâmetro externo** em mm ou polegadas. Meça entre pontas opostas com um paquímetro. Com um número ímpar de dentes não há uma ponta diretamente oposta e a leitura pode ser menor. O desgaste das pontas também reduz a leitura. Compare a estimativa com as medidas de catálogo e confirme o ângulo de pressão antes de encomendar uma peça de reposição.

Para uma engrenagem padrão com z dentes e diâmetro externo D em milímetros, o módulo é `m = D / (z + 2)`. Uma engrenagem de 20 dentes com 44 mm entre pontas tem módulo **2 mm**. Se já souber o módulo ou o passo diametral, insira-o diretamente. O passo diametral conta os dentes por polegada de diâmetro primitivo, portanto `DP = 25.4 / m`.

## Diâmetro primitivo e distância entre eixos

Os círculos primitivos de duas engrenagens padrão se tocam na distância nominal entre eixos. O diâmetro primitivo é `d = m × z`. Com módulo 2 e 20 e 40 dentes, os diâmetros são 40 e 80 mm. Posicione os eixos a **60 mm**, metade da soma dos diâmetros primitivos. Deixe a engrenagem 2 vazia para calcular apenas uma. Use a [calculadora de relação de engrenagens](../gear-ratio-calculator/) para verificar a velocidade e o sentido de rotação de saída.

O passo circular é a distância ao longo do círculo primitivo entre pontos correspondentes de dentes adjacentes, `π × m`. A evolvente começa em um círculo de base de diâmetro `d × cos(20°)`. Para um dente de altura completa com dedendo de 1,25 módulo, o diâmetro de raiz é `d − 2.5 × m`.

## As engrenagens vão engrenar?

Ambas precisam ter o mesmo módulo e ângulo de pressão. Estas dimensões nominais pressupõem engrenagens retas externas sem deslocamento de perfil. A ferramenta pode escavar os dentes de engrenagens pequenas e enfraquecer a raiz. Verifique separadamente a interferência, a folga e a resistência. Engrenagens helicoidais e com deslocamento de perfil exigem outros cálculos.

## Como calcular a capacitância equivalente

Introduz o valor indicado em cada condensador e escolhe a respetiva unidade. Adiciona uma linha por cada componente adicional. Os dois resultados são atualizados em simultâneo para poderes comparar as duas formas de ligar os mesmos componentes. Se um condensador cerâmico tiver a marca `104`, a [calculadora de códigos de condensadores](../capacitor-code-calculator/) interpreta-a como 100 nF.

Por exemplo, 100 nF e 0,1 µF são iguais porque 1 µF equivale a 1000 nF. Ligados em série, estes dois condensadores dão **50 nF**, ou em paralelo **200 nF**. Isto ajuda a escolher componentes para um [circuito de temporização RC](../rc-time-constant-calculator/).

## Que fórmula se aplica?

Usa a mesma unidade para todos os valores ao calcular à mão.

- **Em série**, os condensadores formam um único percurso sem derivações entre eles. Soma os inversos e calcula o inverso da soma. Para dois condensadores, `C = C1 × C2 / (C1 + C2)`. O resultado é menor do que a menor capacitância.
- **Em paralelo**, cada condensador liga-se aos mesmos dois nós. As capacitâncias somam-se diretamente, pelo que `C = C1 + C2 + …`. O resultado é maior do que a maior capacitância.

Num circuito misto, substitui um grupo inteiramente em série ou em paralelo pela sua capacitância equivalente. Repete o processo para os restantes grupos.

## Posso somar as tensões nominais?

Esta calculadora usa capacitâncias ideais. Não determina uma tensão de funcionamento segura. Em paralelo, cada componente recebe toda a tensão aplicada. Em série, a tensão pode dividir-se de forma desigual devido a diferenças de capacitância e de correntes de fuga. Consulta as fichas técnicas dos componentes antes de construir um circuito.

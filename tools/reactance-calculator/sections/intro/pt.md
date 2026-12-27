## Como calcular a reatância capacitiva e indutiva

Escolha **Capacitor** ou **Indutor**, selecione a grandeza desejada e digite os dois valores conhecidos. Para um sinal senoidal, a reatância descreve como um componente se opõe à corrente alternada ao armazenar e devolver energia. Sua magnitude é medida em ohms (Ω).

- **Capacitor** — `X_C = 1 / (2πfC)`. Um capacitor de 100 nF tem cerca de 1.591,55 Ω de reatância a 1 kHz e apenas 159,15 Ω a 10 kHz. Use a [calculadora de código de capacitor](../capacitor-code-calculator/) para ler uma marcação como 104.
- **Indutor** — `X_L = 2πfL`. Um indutor de 10 mH tem cerca de 62,83 Ω de reatância a 1 kHz. A 10 kHz, ela sobe para 628,32 Ω.

As fórmulas usam a frequência `f` em hertz, a capacitância `C` em farads e a indutância `L` em henrys. Confira a unidade ao lado de cada valor. Um microfarad (µF) equivale a 1.000 nanofarads (nF).

## Encontre o valor de um componente ou a frequência

Por exemplo, para obter 100 Ω de reatância capacitiva a 1 kHz, escolha **Capacitância** e digite esses dois valores. A capacitância necessária é de aproximadamente 1,592 µF. Um indutor com a mesma magnitude de reatância nessa frequência precisaria de cerca de 15,92 mH.

Para encontrar a frequência, use `f = 1 / (2πCX_C)` para um capacitor ou `f = X_L / (2πL)` para um indutor.

## Por que a impedância de um capacitor tem sinal negativo?

A calculadora usa magnitudes positivas. Na convenção fasorial usual, um capacitor tem impedância `Z = −jX_C` e um indutor tem `Z = +jX_L`. A unidade imaginária `j` descreve a defasagem de um quarto de ciclo. Em um circuito em série, essas reatâncias opostas podem se cancelar. Explore a ressonância com a [calculadora de diagrama de Bode RC e RLC](../rc-rlc-bode-plot/).

Em corrente contínua no regime permanente, um capacitor ideal se comporta como circuito aberto e um indutor ideal como curto-circuito. Use uma frequência positiva aqui. Componentes reais têm resistência e efeitos parasitas, especialmente perto da autorressonância. Consulte a curva de impedância do fabricante ao escolher um componente físico.

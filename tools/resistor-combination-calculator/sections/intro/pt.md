## Como obter 250 Ω com resistores padronizados

Suponha que um circuito precise de 250 Ω e que você tenha um kit E24. Digite `250`, selecione Ω e escolha E24. O resistor individual mais próximo é **240 Ω**, 4% abaixo do valor desejado. Dois componentes padronizados podem fornecer 250 Ω em qualquer uma das duas configurações.

- **Em série** — Ligue 120 Ω e 130 Ω em sequência. Suas resistências somam 250 Ω.
- **Em paralelo** — Ligue 300 Ω e 1,5 kΩ entre os mesmos dois pontos. Multiplique as resistências e divida pela soma: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

A calculadora encontra a menor diferença absoluta para cada configuração. Você pode usar dois componentes iguais. Se houver empate entre pares, ela favorece o par com menor diferença entre os valores. Para verificar correntes e quedas de tensão, use o [laboratório de circuitos de corrente contínua](/pt/tools/dc-circuit-lab/).

## Qual série de resistores escolher?

Escolha a série que corresponde aos seus componentes. E6, E12, E24 e E96 têm, respectivamente, 6, 12, 24 e 96 valores preferenciais por década. Por exemplo, E12 inclui 4,7 Ω, 47 Ω e 470 Ω. A busca usa valores nominais padronizados de 1 Ω a 10 MΩ. Para identificar um componente, consulte seu [código de cores](/pt/tools/resistor-color-code-calculator/) ou sua [marcação SMD](/pt/tools/smd-resistor-code-calculator/).

## O que significa o erro percentual?

Subtraia o valor desejado da resistência equivalente, divida pelo valor desejado e multiplique por 100. Um erro negativo indica um resultado menor que o desejado; um positivo indica um resultado maior.

Um erro de 0% é exato para os valores nominais indicados. A resistência real varia com a tolerância de fabricação e a temperatura. Verifique a tolerância necessária e a potência dissipada em cada resistor antes de escolher os componentes.

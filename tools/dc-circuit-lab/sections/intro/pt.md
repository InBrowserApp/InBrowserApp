## Calcule a corrente, a queda de tensão e a potência em um circuito de corrente contínua

Escolha **Em série**, **Em paralelo** ou **Mista**. Ajuste a tensão da fonte e os valores de `R1`, `R2` e `R3`. Selecione `Ω`, `kΩ` ou `MΩ` para cada resistor. O esquema e as medições são atualizados a cada alteração. Os valores são mantidos ao mudar o tipo de ligação, então você pode comparar os resultados com os mesmos componentes.

Os resultados mostram a resistência equivalente vista pela fonte, a corrente total e a potência total dissipada pelos resistores. A tabela mostra a queda de tensão, a corrente e a potência em cada resistor. O circuito usa uma fonte ideal de tensão contínua e resistores de valor fixo.

## Experimente um circuito misto

O exemplo inicial liga `R1 = 100 Ω` em série com o par em paralelo formado por `R2 = 200 Ω` e `R3 = 300 Ω`. O par em paralelo tem resistência equivalente de `120 Ω`, o que dá uma resistência total de `220 Ω`. Com uma fonte de `9 V`, a corrente total é de cerca de `40.91 mA`. A queda de tensão em `R1` é de aproximadamente `4.09 V` e restam `4.91 V` em cada ramo em paralelo. Selecione **Em série** com os mesmos componentes para ver a resistência total subir para `600 Ω` e a corrente cair para `15 mA`.

## Como o tipo de ligação muda os resultados?

- **Em série**, as resistências se somam e a mesma corrente passa por todos os resistores. Quanto maior a resistência, maior a queda de tensão.
- **Em paralelo**, todos os resistores têm a mesma tensão entre seus terminais. A soma das correntes nos ramos é a corrente total. A resistência equivalente é o inverso da soma dos inversos das resistências.
- Em uma **ligação mista**, calcule a resistência equivalente do par em paralelo e depois some a resistência do resistor em série.

Use a lei de Ohm, `V = I × R`, para conferir a tensão e a corrente em cada componente. A potência é dada por `P = V × I`. Uma tensão negativa da fonte inverte os sinais da corrente e da queda de tensão em relação às referências do esquema. A potência dissipada pelos resistores continua positiva.

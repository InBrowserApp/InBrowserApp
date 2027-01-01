## Como calcular um L-pad para tweeter

Se a sensibilidade do tweeter for 3 dB maior que a do woofer nas mesmas condições de teste, comece com uma atenuação de 3 dB. Informe a impedância do alto-falante em questão e a atenuação desejada como um número positivo. A calculadora determina os dois resistores que mantêm a impedância de entrada igual à do alto-falante em um modelo puramente resistivo.

Ligue o L-pad à saída da seção passa-altas do [divisor de frequência da caixa acústica](../speaker-crossover-calculator/). Os dois círculos à esquerda representam os terminais de entrada. Ligue R1 em série com o alto-falante e R2 diretamente entre os terminais do alto-falante. No diagrama, Z representa o alto-falante. O L-pad não substitui o filtro passa-altas.

## Exemplo com um alto-falante de 8 Ω

Para uma atenuação de 6 dB, use aproximadamente 3,99 Ω em série e 8,04 Ω em paralelo. Com 10 W na entrada do circuito, R1 dissipa cerca de 4,99 W, R2 dissipa cerca de 2,50 W e o alto-falante recebe cerca de 2,51 W.

Para testar os componentes que você já tem, selecione “Verificar resistores” e informe os valores reais. Com R1 de 4 Ω e R2 de 8 Ω, o mesmo alto-falante recebe metade da tensão de entrada. A atenuação é de cerca de 6,02 dB e a impedância de entrada é de 8 Ω.

## Fórmulas e potência nominal

Para uma atenuação A em decibéis e um alto-falante de impedância Z, a razão entre as tensões é `k = 10^(−A/20)`. As resistências ideais são `R1 = Z(1 − k)` e `R2 = Zk/(1 − k)`. Para outros valores, a associação de R2 e Z em paralelo forma o ramo inferior de um [divisor de tensão](../voltage-divider-calculator/). Some R1 à impedância equivalente desse ramo para obter a impedância de entrada.

A impedância real do alto-falante varia com a frequência. Verifique a carga vista pelo divisor de frequência e pelo amplificador, meça a resposta e considere as tolerâncias dos componentes. Use resistores de potência com refrigeração adequada e potência nominal superior à dissipação calculada. Siga as orientações do fabricante sobre a redução da potência admissível em função da temperatura.

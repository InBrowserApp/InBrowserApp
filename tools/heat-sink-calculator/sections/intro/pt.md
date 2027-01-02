## Qual dissipador de calor devo usar?

Use a resistência térmica máxima para selecionar dissipadores para um único componente de potência sob carga constante. Quanto menor o valor em °C/W, menor a elevação da temperatura para o mesmo fluxo de calor. O valor numérico em K/W é idêntico. Compare as especificações para a vazão de ar e a orientação de montagem previstas dentro do gabinete.

Informe a **potência dissipada na forma de calor**. Evite confundi-la com a potência fornecida à carga. Por exemplo, um regulador linear com queda de tensão de 5 V a 2 A dissipa cerca de 10 W se desconsiderarmos a corrente consumida pelo próprio regulador. Para uma carga resistiva, a [calculadora da lei de Ohm](../ohms-law-calculator/) ajuda a determinar a potência.

Use a maior temperatura do ar prevista perto do dissipador. Escolha um limite de projeto abaixo da temperatura máxima absoluta de junção do componente. Consulte o valor de **RθJC** para a superfície do encapsulamento em contato com o dissipador. Use **RθCS** para a almofada ou pasta térmica e o contato de montagem. A resistência entre a junção e o ambiente não substitui nenhum desses valores.

## Como calcular a resistência térmica do dissipador?

A resistência máxima permitida entre o dissipador e o ambiente é `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Com 10 W, ar a 40 °C, limite de junção de 100 °C, resistência de 1,5 °C/W entre a junção e o encapsulamento e de 0,5 °C/W na interface, o dissipador precisa ter resistência de **4 °C/W ou menos**. Quando necessário, o valor máximo exibido é arredondado para baixo.

Informe 3 °C/W para conferir as temperaturas com esse dissipador. Partindo de 40 °C, some 30 °C no dissipador, 5 °C na interface e 15 °C dentro do componente. A base do dissipador chega a 70 °C, o encapsulamento a 75 °C e a junção a 90 °C. A margem é de 10 °C.

## Quando essa estimativa é válida?

O modelo em série considera que quase todo o calor passa pelo encapsulamento e pelo dissipador. Ele não contempla fluxo significativo de calor pela placa de circuito impresso, dissipadores compartilhados nem pulsos curtos. A vazão de ar, a pressão de contato e as perdas de potência podem variar durante a operação. Verifique as temperaturas nas condições mais desfavoráveis antes de confiar na estimativa.

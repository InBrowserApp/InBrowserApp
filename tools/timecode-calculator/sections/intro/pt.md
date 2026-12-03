## Como converter quadros em código de tempo SMPTE

Escolha a taxa de quadros e o modo de contagem da sua sequência de edição. Em **Quadros para código de tempo**, insira a quantidade de quadros e copie o resultado para um relatório de filmagem, uma planilha de marcação de legendas ou um marcador na linha do tempo. Use **Código de tempo para quadros** para encontrar o quadro correspondente a um código de tempo. Você pode colar os quatro campos com os separadores ou digitar os oito dígitos juntos.

A calculadora começa no quadro 0, no início do dia de código de tempo. Os resultados cobrem um ciclo de 24 horas. Se a linha do tempo começa em `01:00:00:00`, use **Código de tempo para quadros** para converter o ponto inicial e o ponto de destino. Subtraia a contagem inicial da contagem de destino para encontrar a distância até o começo da sequência. A 25 fps, por exemplo, `01:00:10:00` fica 250 quadros depois de `01:00:00:00`.

## Drop-frame e non-drop-frame a 29,97 fps

O código de tempo SMPTE identifica cada quadro com horas, minutos, segundos e quadros. O formato non-drop-frame (NDF, ou quadro não ignorado) conta todos os números e usa dois-pontos antes do campo dos quadros (`HH:MM:SS:FF`). A 29,97 fps a numeração usa uma base de 30 quadros por segundo, então o código de tempo fica cada vez mais atrasado em relação ao tempo real de reprodução.

O formato drop-frame (DF, ou quadro ignorado) reduz essa diferença. A 29,97 fps ele pula os números `;00` e `;01` no início de cada minuto, exceto nos minutos 00, 10, 20, 30, 40 e 50. A 59,94 fps ele pula de `;00` a `;03` nesses mesmos pontos. Todos os quadros do vídeo são preservados. Um ponto e vírgula antes do campo dos quadros (`HH:MM:SS;FF`) identifica um resultado drop-frame. [O guia da Apple sobre códigos de tempo](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) explica essa regra de numeração.

## Exemplos de conversão

| Número de quadros | Taxa de quadros e modo | Código de tempo SMPTE |
| ----------------: | ---------------------- | --------------------- |
|             1.799 | 29,97 fps DF           | `00:00:59;29`         |
|             1.800 | 29,97 fps DF           | `00:01:00;02`         |
|             1.800 | 29,97 fps NDF          | `00:01:00:00`         |
|            17.982 | 29,97 fps DF           | `00:10:00;00`         |
|             1.500 | 25 fps                 | `00:01:00:00`         |

Use a taxa e o modo indicados no Premiere Pro, Final Cut Pro, DaVinci Resolve ou nas especificações de entrega. A 23,976 fps o código de tempo conta 24 números de quadro por segundo nominal. Uma marca de tempo de legenda como `00:01:00.500` representa o tempo decorrido com milissegundos. Confira o formato antes de colar o valor em um editor de legendas.

## Converter entre ângulo e velocidade do obturador

Escolha a taxa de quadros de gravação da câmera. Digite o ângulo do obturador para encontrar o tempo de exposição ou selecione a velocidade do obturador e digite uma fração como `1/50` para encontrar o ângulo. A comparação mostra como manter o mesmo ângulo ao mudar a taxa de quadros. Use a configuração disponível mais próxima e confira o ângulo real caso a velocidade exata não esteja disponível.

Um obturador rotativo de cinema expõe cada quadro através de uma abertura medida em graus. Câmeras digitais usam a mesma convenção para descrever a parte de cada intervalo de quadro que recebe luz.

- Tempo de exposição em segundos = ângulo do obturador ÷ (360 × quadros por segundo).
- Ângulo do obturador = tempo de exposição em segundos × quadros por segundo × 360.

A 24 fps, `1/50` s resulta em 172,8°. A 25 fps, a mesma velocidade resulta em 180°. Um ângulo de 360° cobre um intervalo inteiro e é o limite superior deste cálculo. A leitura da câmera pode limitar a maior exposição disponível.

## O que significa a regra do obturador de 180°?

A 180°, o obturador fica aberto durante metade de cada intervalo de quadro. A 24 fps, são `1/48` s, cerca de 20,83 ms; a 60 fps, são `1/120` s. Se gravar a 120 fps e reproduzir a 24 fps para câmera lenta, use **120 fps** na calculadora. Com 180°, o tempo será `1/240` s.

Um ângulo menor reduz o desfoque de movimento e deixa entrar menos luz. Um ângulo maior produz mais desfoque na mesma taxa de quadros. A regra de 180° é um ponto de partida. Teste com a iluminação real: LEDs com intensidade reduzida e luzes ligadas à rede elétrica podem causar cintilação mesmo a 180°.

## Taxas de quadros fracionárias

As predefinições de 23,976, 29,97 e 59,94 fps usam `24000/1001`, `30000/1001` e `60000/1001` fps. Uma taxa personalizada usa o valor informado. Por exemplo, 180° na predefinição de 23,976 resulta em aproximadamente `1/47,952` s.

Use a [calculadora de timecode SMPTE](/pt/tools/timecode-calculator/) para converter números de quadros em posições na linha do tempo. Se a imagem estiver clara demais na velocidade escolhida, a [calculadora de filtro ND](/pt/tools/nd-filter-calculator/) mostra quanta luz um filtro transmite.

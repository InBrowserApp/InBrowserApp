## Monte e teste um circuito lógico digital

Este simulador de portas lógicas online permite montar um circuito combinacional com chaves de entrada, portas lógicas e indicadores de saída. Ele funciona no navegador e mostra o resultado a cada alteração nas entradas ou nas ligações.

1. Abra um exemplo ou escolha **Circuito em branco**. Use o seletor de componentes para adicionar uma chave de entrada, um indicador de saída ou uma porta lógica.
2. Selecione um pino de saída à direita de um componente e depois um pino de entrada à esquerda de outro. Uma saída pode alimentar várias entradas. Ao conectar uma nova fonte a um pino ocupado, a ligação anterior é substituída.
3. Alterne as chaves de entrada entre `0` e `1`. Os valores na área de montagem se atualizam na hora. Para remover uma ligação, selecione o pino de entrada conectado e escolha **Desconectar**. Use **Desfazer** para recuperar uma disposição ou ligação anterior.

## Experimente o meio somador e o somador completo

Um meio somador soma dois bits, `A` e `B`. A porta XOR produz o bit de soma `S` e a porta AND produz o bit de transporte `C`, também chamado de _carry_ ou “vai um”. O exemplo começa com `A = 0` e `B = 1`, portanto `S = 1` e `C = 0`. Coloque as duas entradas em `1` para ver o resultado binário `10`. O bit de soma passa a `0` e o bit de transporte passa a `1`.

O somador completo recebe uma terceira entrada, o bit de transporte de entrada `Cin`. Escolha **Somador completo** para ver como duas portas XOR, duas portas AND e uma porta OR combinam as três entradas e produzem `S` e `Cout`. Coloque as três entradas em `1` para obter o bit de soma e o bit de transporte de saída em `1`.

## O que as portas e os sinais indicam?

- **AND** produz `1` quando as duas entradas estão em nível alto. **OR** produz `1` quando pelo menos uma entrada está em nível alto.
- **XOR** produz `1` quando as duas entradas são diferentes. **XNOR** produz `1` quando são iguais.
- **NOT** inverte sua única entrada. **NAND** inverte o resultado de AND e **NOR** inverte o resultado de OR.

Um traço (`–`) indica um sinal desconhecido. Procure um pino de entrada sem ligação em um componente anterior. Algumas portas conseguem determinar a saída com uma só entrada, como AND quando uma entrada vale `0`. O simulador avalia a lógica combinacional com propagação imediata. Laços de realimentação são bloqueados porque podem depender do estado anterior.

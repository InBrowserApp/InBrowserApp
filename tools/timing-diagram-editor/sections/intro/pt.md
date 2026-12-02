## Crie um diagrama de temporização para sinais digitais

Escolha **Adicionar sinal** para incluir uma linha. Digite um nome curto e a forma de onda. Cada caractere representa um intervalo de tempo de duração igual. Coloque os sinais em linhas separadas para comparar quando mudam no mesmo eixo temporal.

Use **Carregar exemplo** para ver juntos os sinais de clock, de dados e de controle da troca. Altere um nome ou uma forma de onda e acompanhe a prévia em tempo real. Use **Desfazer** para recuperar o conjunto anterior de sinais depois de remover uma linha ou carregar o exemplo.

## Leia e edite os estados da forma de onda

- `0` indica nível lógico baixo e `1` indica nível lógico alto.
- `x` indica um estado desconhecido, representado por uma área sombreada no diagrama.
- `z` indica alta impedância, representada por uma linha tracejada.
- `.` prolonga o estado anterior por um intervalo. Um ponto no início representa um estado desconhecido. Você pode separar trechos da forma de onda com espaços para facilitar a leitura.

No exemplo, `DATA` usa `x.0.1...z.`. Começa em estado desconhecido por dois intervalos, permanece em nível baixo por dois, passa para o nível alto por quatro e termina em alta impedância por dois. Compare essas mudanças com `CLK`, que alterna entre nível baixo e alto a cada intervalo. Edite um caractere para ver como o deslocamento de uma transição altera o diagrama.

## Exporte o diagrama para documentar seu projeto

Escolha **Baixar SVG** para salvar um diagrama vetorial que possa ser inserido em um documento, uma apresentação ou uma anotação de projeto. Escolha **Baixar WaveJSON** para salvar os nomes dos sinais e as sequências de estados em JSON para usar no WaveDrom. As duas exportações incluem os sinais com formas de onda válidas e preenchidas e usam os mesmos intervalos da prévia.

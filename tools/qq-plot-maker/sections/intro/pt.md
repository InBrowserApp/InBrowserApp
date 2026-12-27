## Como interpretar um gráfico Q-Q normal?

Cole uma coluna de medições ou de resíduos de um modelo na amostra A. O eixo vertical mostra as observações ordenadas e o horizontal mostra os quantis correspondentes da distribuição normal padrão. Se os pontos ficarem próximos de uma reta, o formato da distribuição é, em linhas gerais, compatível com uma normal.

No exemplo, a mediana 6 forma um par com o quantil teórico 0. A maior observação, 15, fica acima da reta de referência. É um valor maior do que sugere a dispersão na região central. Confira o registro original e procure padrões nos pontos vizinhos antes de considerar uma observação atípica. O gráfico Q-Q por si só não comprova a normalidade.

## Como são calculados os quantis da normal e a reta de referência?

Para o posto i entre n valores ordenados, a probabilidade atribuída é `(i − a) / (n + 1 − 2a)`. Assim como na função `ppoints` do R, a vale 3/8 para até 10 observações e 1/2 para amostras maiores. A inversa da função de distribuição acumulada da normal padrão transforma cada probabilidade em uma coordenada horizontal. Outras convenções podem alterar um pouco a posição dos pontos nas caudas.

A reta passa pelos pontos que associam o primeiro e o terceiro quartis teóricos aos respectivos quartis da amostra. No exemplo, os quartis amostrais são 4 e 8. O cálculo usa interpolação linear entre postos consecutivos. Os valores repetidos permanecem na amostra e podem formar degraus horizontais. Se os quartis forem iguais, a reta fica oculta.

## Como comparar duas amostras de tamanhos diferentes?

Use a mesma unidade nas duas amostras. A fica no eixo horizontal e B no vertical. Cada lista é ordenada separadamente. Se tiverem o mesmo tamanho, os dois menores valores formam o primeiro par, os dois seguintes formam o segundo e assim por diante. Caso contrário, a lista menor determina o número de pares. Na maior, a interpolação é linear entre postos consecutivos, do mínimo em 0% ao máximo em 100%.

No exemplo, o segundo dos seis pares corresponde a 20%. A vale 3,6 e B vale 4. O ponto fica acima de `y = x` porque B é maior nessa posição. Um deslocamento quase paralelo sugere uma diferença de localização. Uma mudança na inclinação sugere uma diferença de dispersão. O CSV contém todos os pares, mesmo quando vários pontos se sobrepõem.

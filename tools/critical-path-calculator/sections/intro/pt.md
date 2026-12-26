## Como encontrar o caminho crítico de um projeto?

Digite uma tarefa por linha na ordem **nome, duração, predecessoras**. Separe os campos com ponto e vírgula ou tabulação. Por exemplo, `Desenvolvimento;3;Design,Revisão` indica que Desenvolvimento dura três unidades de tempo e só pode começar quando Design e Revisão terminarem. Cole as linhas da planilha sem o cabeçalho. Os nomes precisam coincidir exatamente, mas as linhas podem estar em qualquer ordem.

Use uma única unidade, como horas ou dias úteis. Informe duração 0 para um marco. O tempo é contado a partir do início do projeto. Uma tarefa de dois dias que começa em 0 termina em 2, quando a próxima pode começar. O cálculo pressupõe recursos disponíveis, sem interrupções de calendário nem esperas extras entre tarefas.

No exemplo, Planejamento leva 2 dias, Design leva 4 e Desenvolvimento leva 3. O marco Lançamento não acrescenta tempo. Esse caminho leva **9 dias**. Redação e Revisão somam 3 dias e ocorrem em paralelo com Design. Somar todas as durações superestimaria a duração do projeto.

## Qual é a diferença entre folga total e folga livre?

A folga total indica quanto uma tarefa pode atrasar sem adiar o fim do projeto. A folga livre indica quanto ela pode atrasar sem alterar o início mais cedo de nenhuma sucessora direta. Todas as tarefas sem sucessoras têm como prazo o fim do projeto.

Redação termina em 4 e Revisão pode começar imediatamente. Redação tem **1 dia de folga total** e folga livre zero. Um dia de atraso desloca Revisão para o dia 5 e ainda permite que Desenvolvimento comece em 6. Redação e Revisão compartilham esse dia. Usá-lo duas vezes atrasaria o lançamento.

## Como o método do caminho crítico (CPM) trata um empate?

O cálculo para a frente adota como início mais cedo o maior dos términos mais cedo das predecessoras e soma a duração. O cálculo de trás para a frente adota como término mais tarde o menor dos inícios mais tarde das sucessoras e subtrai a duração. A folga total é a diferença entre o início mais tarde e o início mais cedo.

Altere a duração de Revisão de 1 para 2 dias. Os dois ramos terminam em 6 e o projeto continua levando 9 dias. Use os botões de navegação para conferir os dois caminhos críticos. Encurtar apenas um ramo mantém a duração do outro.

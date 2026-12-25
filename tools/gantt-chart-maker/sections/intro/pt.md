## Como criar um gráfico de Gantt a partir de uma planilha

Organize três colunas com o nome da tarefa, a data de início e a data de término. Se acompanhar o progresso, adicione uma quarta coluna com um número inteiro de 0 a 100. Use o formato `YYYY-MM-DD` nas duas datas. Copie as linhas sem o cabeçalho e cole em **Tarefas**. Você também pode digitar os dados separados por vírgulas. Se o nome de uma tarefa tiver vírgula, coloque-o entre aspas duplas.

Por exemplo, `Design,2026-05-06,2026-05-12,80` cria uma barra de sete dias com 80% do trabalho concluído. No exemplo, o desenvolvimento começa em 9 de maio e coincide com o design por quatro dias. O lançamento em 21 de maio dura um dia porque as duas datas são iguais.

## Como ler o cronograma

Cada linha representa uma tarefa. O tempo avança da esquerda para a direita. A barra inclui o primeiro e o último dia previstos. O trecho mais escuro mostra o trabalho concluído. Deixe o progresso em branco se não souber a porcentagem. Digite 0 se a tarefa ainda não começou.

A ordem das tarefas é a mesma da planilha. O cronograma inclui fins de semana e feriados. Use a [calculadora de dias úteis](/tools/business-days-calculator/) para conferir os dias de trabalho separadamente. Alterar uma data afeta apenas a linha correspondente. Para planejar tarefas com dependências, experimente um gráfico de Gantt no [pré-visualizador de Mermaid](/tools/mermaid-previewer/).

## Como compartilhar o plano do projeto

Use o PNG em slides ou cole a imagem copiada em um relatório. O SVG mantém a nitidez ao ser redimensionado para impressão. Os dois formatos incluem o título, os nomes das tarefas e as datas. Verifique se há dados confidenciais antes de compartilhar o gráfico. O processamento ocorre no navegador.

Em projetos maiores, divida o plano em fases de até 50 tarefas e 366 dias corridos cada. Você pode preparar as linhas no [editor de CSV](/tools/csv-editor/).

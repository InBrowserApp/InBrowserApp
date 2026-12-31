## Como exportar o Google Tarefas para o Excel ou o Planilhas Google

No [Google Takeout](https://takeout.google.com/), desmarque todos os produtos, selecione o Google Tarefas e crie uma exportação. Baixe e descompacte o arquivo. Em seguida, abra aqui o arquivo `Tasks.json` da pasta Tasks. Confira a prévia e baixe o CSV. A conversão é feita no navegador sem acessar sua Conta do Google.

## Como as listas e subtarefas aparecem na planilha

Cada tarefa ocupa uma linha, na ordem em que aparece no arquivo. Por exemplo, se “Reservar uma sala” for uma subtarefa de “Organizar uma oficina”, as duas aparecerão na planilha. Na linha da subtarefa, a coluna `Parent task` mostrará “Organizar uma oficina”. O conversor procura o ID da tarefa principal na mesma lista. Se a tarefa principal não for encontrada ou se o ID for ambíguo, o título ficará em branco e o ID será exportado mesmo assim.

O CSV usa cabeçalhos em inglês e mantém os códigos de status como `needsAction` e `completed`. Ele inclui as tarefas concluídas e mantém as excluídas ou ocultas quando presentes. Para excluir estas últimas da visualização, filtre as colunas `Deleted` e `Hidden`. O conversor ignora entradas que não têm título, notas nem ID.

## Prazos e horários de início agendados

O prazo e o início previsto podem ser diferentes. O CSV mantém as colunas `Due` e `Scheduled start` separadas. Se houver um horário de início marcado como atual, o conversor usará esse horário. Caso contrário, usará o primeiro disponível. As datas mantêm os fusos horários originais. O arquivo reflete os dados no momento da exportação e não recria lembretes recorrentes.

Importe o CSV em UTF-8 e defina o formato das colunas de IDs e datas como texto para evitar alterações automáticas. Os valores que podem ser interpretados como fórmulas recebem um apóstrofo no início. Confira as notas privadas no [editor de CSV](/pt/tools/csv-editor/) antes de compartilhar o arquivo ou [converta o CSV em XLSX](/pt/tools/csv-to-xlsx-converter/) para obter uma pasta de trabalho do Excel.

## Converter uma tabela larga para o formato longo

Os relatórios de vendas mensais têm muitas vezes uma coluna por mês. Muitos gráficos, bases de dados e ferramentas de análise precisam de uma única coluna de data e outra de valor. **Anular a dinamização** repete os identificadores para cada medição. Os registos individuais são preservados sem serem somados.

Cole um intervalo do Excel ou Google Sheets ou abra um ficheiro CSV ou TSV em UTF-8. Use uma linha de cabeçalhos com um nome distinto para cada coluna. Selecione as colunas a manter, como produto e loja. Se necessário, altere o nome das duas novas colunas. A pré-visualização segue primeiro a ordem original das linhas e depois a das colunas.

## Exemplo com dois meses

Para os cabeçalhos `Produto,Jan,Fev` e uma linha `Chá,12,9`, mantenha Produto e chame Mês e Vendas às novas colunas. As linhas de saída são `Chá,Jan,12` e `Chá,Fev,9`. Dez produtos e doze colunas mensais produzem **120 linhas** quando os valores vazios são incluídos.

Deixe **Ignorar valores vazios** desativado para preservar medições em falta. Ao ativar a opção, as células vazias são removidas, mas o zero é mantido. Para identificadores com zeros iniciais, importe o CSV descarregado como texto na folha de cálculo. Ao exportar, a ferramenta coloca um apóstrofo antes de possíveis fórmulas.

## Quando devo transpor ou dinamizar em vez disso?

Use o [transpositor de CSV](../csv-transposer/) para trocar todos os eixos de linhas e colunas. Use o [gerador de tabelas dinâmicas](../pivot-table-generator/) para resumir registos longos por grupo. Para um livro do Excel, copie primeiro o intervalo ou [exporte a folha para CSV](../spreadsheet-data-export/).

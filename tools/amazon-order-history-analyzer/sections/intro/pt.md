## Quanto já gastei na Amazon?

Use o histórico de pedidos da loja Amazon para consultar o valor bruto por ano. Selecione um ano para comparar os meses em que houve pedidos. Troque de moeda para consultar cada uma separadamente. O resumo mostra a quantidade de pedidos distintos e o pedido de maior valor no período. Você pode copiá-lo sem incluir os códigos dos pedidos, os nomes dos produtos ou os endereços.

Na seção de privacidade da sua conta da Amazon, solicite uma cópia dos seus dados e inclua o histórico de pedidos. Quando o arquivo estiver disponível, descompacte-o e escolha `Retail.OrderHistory.1.csv` ou `Order History.csv`. Abra um arquivo de pedidos da loja por vez. O navegador lê os dados no seu dispositivo sem pedir sua senha da Amazon.

## Por que o número de pedidos pode ser diferente do número de linhas?

Um pedido pode incluir vários produtos. Por exemplo, duas linhas com o mesmo `Order ID` e valores de 12,50 e 7,50 USD contam como um único pedido de 20,00 USD. Outro pedido de 5,00 USD eleva o total para **25,00 USD em dois pedidos**. O maior pedido é de 20,00 USD.

A ferramenta soma uma vez o valor de `Total Owed` ou `Total Amount` de cada linha, sem multiplicá-lo por `Quantity`. As linhas repetidas também entram na soma. Por isso, use o arquivo original sem acrescentar cópias com registros em comum. A data corresponde ao dia indicado em `Order Date`, sem conversão de fuso horário.

## Quais linhas entram no cálculo?

Use um arquivo UTF-8 separado por vírgulas com cabeçalhos em inglês, um identificador do pedido, uma data que comece com `YYYY-MM-DD`, um código de três letras em `Currency` e um valor total por linha maior ou igual a zero. No CSV, use ponto decimal, até quatro casas decimais e nenhum separador de milhar. O relatório conta as linhas ignoradas no arquivo inteiro.

As linhas com `Canceled` ou `Cancelled` em `Order Status` ou `Shipment Status` são excluídas. Os demais status, inclusive pedidos em aberto, entram no cálculo se a linha for válida. Se as colunas de status estiverem ausentes ou traduzidas, pedidos cancelados podem permanecer no total. A ferramenta não cruza os dados com reembolsos separados, arquivos de compras digitais ou transações bancárias. O resultado pode diferir do valor líquido cobrado no cartão.

Examine cada linha no [editor de CSV](../csv-editor/) ou agrupe os dados por outras colunas com o [gerador de tabela dinâmica](../pivot-table-generator/).

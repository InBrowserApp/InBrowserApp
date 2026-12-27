## Converter um extrato bancário para QIF

Abra uma exportação CSV ou TSV de uma única conta e moeda. Se houver um título acima da tabela, selecione a linha com os nomes das colunas. Associe data, beneficiário e valor. Se houver colunas separadas de débito e crédito, associe débitos às saídas e créditos às entradas.

Compare os totais com o extrato. Uma compra deve ser negativa e um depósito positivo. Se o banco usar valores positivos para compras no cartão, inverta os sinais da coluna única de valores. Para `1,234`, escolha explicitamente o separador decimal e confira se a prévia mostra o inteiro 1234 ou o decimal 1.234.

## Escolher as datas de entrada e saída separadamente

Em um CSV com o dia primeiro, `03/04/2026` significa 3 de abril. Ao escolher o mês primeiro na saída QIF, a data se torna `D04/03/2026`. Selecione a mesma ordem no programa de destino. Confira o primeiro registro antes de importar o arquivo inteiro.

Para um pagamento de 48.25, `T-48.25` indica o valor com sinal. As linhas `P`, `M` e `L` contêm beneficiário, nota e categoria. Cada transação termina com `^`. Quebras de linha dentro dos campos viram espaços. Dois-pontos podem separar categoria e subcategoria, como em `Food:Groceries`.

## O que posso importar?

O download é um arquivo Quicken Interchange Format em UTF-8 para conta bancária, cartão de crédito ou dinheiro. Escolha a conta de destino e a moeda correspondentes no seu programa. O suporte varia conforme o aplicativo e a versão. Confira se há duplicatas antes de importar as mesmas datas duas vezes.

Use até 50.000 linhas de dados e 8 MiB. Cada linha representa uma transação. Operações de investimento, transferências entre contas e categorias divididas não são suportadas. Para corrigir linhas, use o [editor de CSV](/pt/tools/csv-editor/). Se o programa precisar de dados da conta e código de moeda, experimente [CSV para OFX](/pt/tools/csv-to-ofx-converter/). Para examinar um QIF existente, use [QIF para CSV](/pt/tools/qif-to-csv-converter/).

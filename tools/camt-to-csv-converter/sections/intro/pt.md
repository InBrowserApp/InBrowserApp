## Como abrir um extrato CAMT.053 no Excel?

Escolha o extrato **CAMT.053 XML** do banco ou experimente o exemplo. Confira conta, datas e valores na prévia e baixe o CSV. No Excel, importe como UTF-8 com vírgula como delimitador. Defina as colunas de conta e referência como **Texto** para preservar zeros iniciais. Se a planilha usar vírgula decimal, escolha uma configuração regional que leia ponto decimal ao importar os valores.

## Quais transações aparecem no CSV?

Cada lançamento bancário (`Ntry`) vira uma linha. Um crédito de EUR 1250.00 aparece como **1250.00** e um débito de EUR 48.75 como **-48.75**. A moeda tem sua própria coluna. Filtre por conta, moeda e status do lançamento antes de somar valores. Os saldos inicial e final são excluídos.

Um pagamento em lote pode conter vários detalhes de transações sob um lançamento. O conversor mantém o total do banco uma vez e combina nomes e detalhes de pagamento disponíveis na mesma linha. A data de contabilização registra quando o banco lançou a operação. A data-valor é usada para calcular juros.

## Quais arquivos posso usar?

Use um extrato bancário ISO 20022 não compactado em UTF-8 com uma mensagem `BkToCstmrStmt`. Relatórios CAMT.052, notificações CAMT.054 e instruções de pagamento são mensagens diferentes. O CSV é um resumo. Guarde o XML para conciliação e detalhes específicos do banco.

Para outras exportações bancárias, experimente [OFX para Excel](../ofx-to-excel/) ou [QIF para CSV](../qif-to-csv-converter/).

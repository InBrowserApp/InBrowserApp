## Compare repasses da Stripe com créditos bancários

Na Stripe, abra **Reconciliação de repasses** e baixe o CSV **Itemized** dos repasses automáticos. Inclua o ID e a data do repasse, o ID da transação de saldo, a categoria do relatório, a moeda, o valor bruto, a tarifa e o valor líquido. Inclua o token de referência ou o ID de rastreamento do repasse, quando disponível. Exporte o extrato da mesma conta bancária para um período que cubra esses repasses.

Abra os dois CSVs e, se necessário, associe as colunas bancárias de data, valor e moeda. Escolha a moeda do extrato quando o arquivo não tiver uma coluna de moeda. Os valores usam unidades principais, como `1234.56` USD, e o valor bancário deve ser positivo para dinheiro recebido. Você pode associar uma coluna de referência ou descrição bancária para ajudar a identificar os repasses. Ambos os arquivos permanecem no navegador.

Adicione os nomes das colunas à primeira linha do CSV bancário. Na exportação da Stripe, use ponto como separador decimal dos valores.

## Confira correspondências, tarifas e reembolsos por repasse

A ferramenta agrupa as linhas da Stripe por ID do repasse, soma os valores líquidos e mostra tarifas e reembolsos nessa moeda. Primeiro, busca um ID de repasse, token de referência ou ID de rastreamento único. Uma correspondência por referência com valor ou moeda diferente permanece no relatório para revisão. Sem referência, um único crédito com o mesmo valor e moeda, até três dias antes ou depois da data do repasse na Stripe, é sugerido como correspondência.

Se vários créditos ou repasses puderem corresponder, confira o extrato bancário antes de escolher. A data do repasse na Stripe é uma data de relatório, então o banco pode registrar o crédito em outro dia. Se o arquivo bancário incluir outros depósitos, eles poderão aparecer como créditos bancários não conciliados.

## Exporte diferenças para acompanhamento

Escolha **Exportar diferenças** para salvar em CSV as correspondências sugeridas, diferenças de valor ou moeda e linhas não conciliadas. Use o ID do repasse e o número da linha bancária para localizar cada item nos arquivos originais. Para saber mais sobre os campos exportados e os prazos dos repasses automáticos, consulte o [relatório de reconciliação de repasses da Stripe](https://docs.stripe.com/reports/payout-reconciliation).

A diferença é o crédito bancário menos o valor líquido da Stripe e só é calculada quando ambos estão na mesma moeda.

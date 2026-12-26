## Como abrir um arquivo QIF no Excel

Escolha um arquivo Quicken Interchange Format ou experimente o exemplo. Confira datas, beneficiários e valores e baixe o CSV. A conversão ocorre no navegador e não exige login no banco.

No Excel, importe por **Dados → De Texto/CSV**. Selecione UTF-8 e vírgula como separador. Importe datas como texto se a ordem for ambígua: `03/04/2025` pode significar 4 de março ou 3 de abril. Para valores, use os separadores decimal e de milhar da conta de origem. A planilha pode alterar valores se você abrir o CSV diretamente.

## O que acontece com transações divididas?

Um registro QIF termina com `^`. A linha D contém a data, P o beneficiário e T o valor total. Uma compra de **−45,00**, dividida entre mercado de −30,00 e artigos domésticos de −15,00, gera uma linha CSV com −45,00 na coluna de valor. A célula de detalhes mantém categoria, observação e valor juntos. Ao somar a coluna, a compra é contada uma vez.

## Contas compatíveis e limites

Use exportações de contas bancárias, dinheiro, cartão de crédito, ativos ou passivos. Nomes de contas são lidos quando presentes; listas como categorias são ignoradas. Exporte investimentos separadamente. A tabela de transações não é um backup de todas as configurações do Quicken; guarde o arquivo original.

O arquivo pode ter até 50.000 transações e 8 MiB. UTF-8 é aceito com ou sem marca de ordem de bytes (BOM); UTF-16 exige BOM. Se a decodificação UTF-8 falhar, confira atentamente a prévia em Windows-1252. Textos semelhantes a fórmulas de planilha podem receber um apóstrofo inicial. Para outros extratos, use [OFX ou QFX para Excel](../ofx-to-excel/). Ajuste colunas antes da importação no [editor CSV](../csv-editor/).

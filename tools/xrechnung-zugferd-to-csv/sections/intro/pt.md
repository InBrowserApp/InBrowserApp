## Converta faturas XRechnung e ZUGFeRD em um único CSV

Selecione ou arraste todos os arquivos de fatura juntos. A prévia mostra uma linha por fatura que pode ser lida. Escolha **Baixar CSV** para salvar o lote completo, mesmo que a prévia mostre apenas as primeiras linhas. Abra o CSV em UTF-8 no Excel, no LibreOffice Calc ou no Google Planilhas. Se o Excel colocar tudo em uma única coluna, importe o arquivo em UTF-8 com a vírgula como separador. Importe a coluna de números de fatura como texto para preservar zeros à esquerda.

## Quais arquivos você pode usar?

O formato XRechnung usa XML com sintaxe UBL ou CII. Para ZUGFeRD 2.x e Factur-X, escolha o PDF com o XML da fatura incorporado, ou o XML extraído do PDF. Se você recebeu um PDF comum ou digitalizado, solicite a fatura estruturada a quem enviou o arquivo. Os arquivos ignorados aparecem com o nome e o motivo. Você pode baixar todas as faturas que foram lidas com sucesso.

## Confira os valores e as notas de crédito

O CSV inclui o nome do arquivo de origem, o número e a data da fatura, o fornecedor, o tipo de documento, a moeda, o total sem IVA, o IVA, o total com IVA e o saldo a pagar. Cada valor vem do campo correspondente da fatura. Os valores ausentes ficam em branco. O saldo a pagar pode ser diferente do total com IVA por causa de adiantamentos ou arredondamentos. A exportação mantém a moeda e o sinal dos valores declarados, inclusive em notas de crédito. Filtre por moeda antes de somar os valores e use o tipo de documento para conciliar as notas de crédito.

Os arquivos são processados no navegador. Guarde as faturas originais para seus registros. Use o [Visualizador de faturas eletrônicas](/pt/tools/e-invoice-viewer/) para conferir os itens e os dados de pagamento de uma fatura individual.

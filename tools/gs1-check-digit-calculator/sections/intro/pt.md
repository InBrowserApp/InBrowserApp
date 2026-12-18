## Calcular um dígito de verificação em falta

Escolha o formato do número completo. Cole um identificador por linha, incluindo os zeros iniciais. Por exemplo, selecione **GTIN-13 (EAN-13) / GLN** e insira `400638133393`. A calculadora adiciona `1`, obtendo `4006381333931`. Insira o número completo para verificar o último dígito.

Um número de 12 dígitos pode ser um UPC-A completo ou os primeiros 12 dígitos de um EAN-13. O formato escolhido determina a operação. Numa lista de formatos mistos, verifique cada formato separadamente.

## Que formato GS1 devo escolher?

- **GTIN-8 (EAN-8)**: 7 dígitos mais um dígito de verificação. Um código UPC-E comprimido segue regras diferentes.
- **GTIN-12 (UPC-A)**: 11 dígitos mais um dígito de verificação.
- **GTIN-13 (EAN-13)** e **GLN**: 12 dígitos mais um dígito de verificação. Um GLN identifica uma entidade ou localização.
- **GTIN-14**: 13 dígitos mais um dígito de verificação; identifica frequentemente uma caixa de produtos.
- **SSCC**: 17 dígitos mais um dígito de verificação para identificar uma unidade logística, como uma palete. Omita o identificador de aplicação `(00)`.

## Como funciona o dígito de verificação GS1

Começando pelo dígito mais à direita **antes** do dígito de verificação, multiplique alternadamente por 3 e 1 e some os produtos. Para `400638133393`, a soma é 89. Ao adicionar 1 obtém-se 90, o múltiplo de dez seguinte. Se a soma já terminar em zero, o dígito de verificação é 0.

Uma divergência pode estar em qualquer posição. Compare o número completo com a fonte antes de o alterar. Um dígito de verificação correto não prova que a GS1 atribuiu o número nem que este pertence a uma empresa específica.

Ao colar os resultados numa folha de cálculo, formate a coluna de destino como texto para preservar os zeros iniciais e os números longos. Use o [gerador de códigos de barras](/pt/tools/barcode-generator/) para criar um código ou o [analisador de códigos GS1](/pt/tools/gs1-barcode-parser/) para separar os campos de uma leitura.

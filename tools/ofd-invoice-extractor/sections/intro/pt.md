## Como extrair dados de uma fatura OFD

Escolha ou arraste uma fatura chinesa de IVA no formato `.ofd`. O navegador lê os dados estruturados no arquivo e mostra os detalhes da fatura. Selecione **Copiar dados** para colar os campos e valores exibidos em outro aplicativo. Selecione **Baixar JSON** para salvar um arquivo para um script ou outro sistema. A fatura fica no seu dispositivo.

## Quais campos da fatura estão disponíveis?

O resultado pode incluir o número da fatura e, quando disponível, o código da fatura. Também pode mostrar a data de emissão, os nomes e as identificações fiscais do comprador e do vendedor, o valor antes do imposto, o valor do imposto e o total com imposto. Só aparecem os campos disponíveis na fatura. O JSON salva os valores como texto para preservar os zeros à esquerda dos números de fatura e as casas decimais dos valores.

## Quais faturas OFD posso usar?

Use uma fatura chinesa de IVA original cujo arquivo OFD contenha o XML da fatura ou tags estruturadas que apontam para o texto da fatura. A extração requer esses dados, portanto arquivos que contêm apenas imagens ficam de fora. Algumas faturas totalmente digitais são entregues como um arquivo XML separado. A ferramenta abre arquivos OFD e extrai os campos do cabeçalho, sem validar assinaturas eletrônicas nem ler os itens da fatura.

Use o [visualizador de OFD](../ofd-viewer/) para ler a fatura como ela aparece na página ou [converta OFD em PDF](../ofd-to-pdf-converter/) para compartilhar uma cópia com layout fixo.

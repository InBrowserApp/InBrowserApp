## Verificar um CSV de produtos da Shopify antes da importação

Abra o CSV que você pretende importar ou cole-o em **CSV de produtos**. Escolha **Adicionar novos produtos** ou **Atualizar produtos existentes**. O verificador indica a linha da planilha e o que precisa ser alterado. Abra **Testar exemplo** para ver uma variante duplicada e um preço inválido. O CSV é processado no navegador.

## Corrigir cabeçalhos e agrupar linhas de variantes

Novos produtos precisam da coluna `Title`. Para adicionar variantes ou atualizar produtos, também é necessário `URL handle`. O verificador reconhece cabeçalhos antigos comuns, como `Handle` e `Variant Price`. Mantenha os cabeçalhos da exportação da Shopify, separe as colunas por vírgulas e salve o arquivo em UTF-8.

Mantenha juntas todas as linhas de um produto com o mesmo identificador. Coloque o título na primeira linha e atribua a cada variante uma combinação diferente de valores de opção. Por exemplo, uma camisa pode ter uma linha `Black` e outra `Blue` sob o mesmo identificador. Para adicionar outra imagem, use uma linha apenas com o identificador e os detalhes da imagem do produto.

## Ler o relatório e verificar novamente

Localize na planilha o número da linha informado, contando o cabeçalho como linha 1. Corrija primeiro os erros e depois analise os avisos que podem depender das configurações de importação. Por exemplo, altere o preço de `$19.99` para `19.99`. Salve ou cole o CSV corrigido e execute **Verificar CSV** novamente.

O verificador analisa o próprio arquivo. A Shopify verifica as configurações da loja, os produtos e variantes existentes e a disponibilidade das imagens durante a importação. Consulte o [formato CSV de produtos da Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) para ver as definições das colunas e um exemplo de exportação.

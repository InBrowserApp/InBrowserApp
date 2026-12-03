## Comparar versões de JSON Schema antes de alterar uma API

Revise duas versões de JSON Schema para encontrar propriedades que passaram a ser obrigatórias, tipos que mudaram e valores de enum adicionados ou removidos. Cole cada esquema ou abra um arquivo JSON local. A comparação é feita no navegador.

## Localizar cada diferença no esquema

Coloque a versão publicada em **Antes** e a versão proposta em **Depois**. Em seguida, selecione **Comparar esquemas**. **Carregar exemplo** mostra um esquema de resposta de API em que `name` passa a ser obrigatório, `id` muda de `integer` para `string` e `archived` é adicionado ao enum `status`.

O resultado mostra o JSON Pointer de cada palavra-chave alterada. Por exemplo, `/properties/id/type` aponta para a declaração `type` de `id`. Use os grupos para revisar propriedades obrigatórias, tipos ou valores de enum, ou filtre por parte de um ponteiro. Mudar apenas a ordem das propriedades obrigatórias, dos nomes dos tipos ou dos valores de enum mantém o resultado da comparação.

## Avaliar o impacto na API

A comparação percorre propriedades declaradas, definições nomeadas em `$defs` e `definitions` e esquemas de itens de arrays. Ela também mostra mudanças diretas em `$ref`. Para comparar o conteúdo de um arquivo referenciado separadamente, compare as versões desse arquivo diretamente.

Quando uma propriedade se torna obrigatória, verifique os dados que a omitem. Se um valor de enum for removido, confira os exemplos e os clientes que ainda o enviam. O relatório cobre as palavras-chave exibidas. Use um validador de JSON Schema com dados representativos para verificar o efeito combinado do esquema e de suas regras de validação.

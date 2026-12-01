## Abra um esquema GraphQL

Cole a definição do esquema GraphQL em SDL (Schema Definition Language), abra um arquivo de esquema ou importe um resultado de introspecção GraphQL em JSON. Escolha **Explorar esquema** para navegar pelos tipos e pelas diretivas personalizadas. Você pode consultar um esquema salvo mesmo quando a API está inacessível pelo navegador.

## Navegue de um campo até o tipo correspondente

Escolha **Usar exemplo** e abra **Raiz de consultas**. Encontre o campo `book`, confira o argumento obrigatório `id: ID!` e selecione `Book` para ver os campos que você pode solicitar. Um `!` ao final indica que o tipo não aceita valores nulos. Colchetes, como em `[Book!]!`, indicam uma lista. A posição dos pontos de exclamação indica se a lista e seus elementos podem ser nulos.

## Leia um resultado de introspecção em JSON

Abra o resultado de introspecção salvo no seu cliente GraphQL. O explorador aceita um objeto JSON com `__schema` ou uma resposta com `data.__schema`. Uma consulta GraphQL comum retorna os dados solicitados. Use o recurso de exportação do esquema do cliente ou uma consulta de introspecção para obter um arquivo que descreva a API.

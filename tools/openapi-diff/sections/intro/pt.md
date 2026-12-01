## Compare duas especificações OpenAPI

Cole ou abra a versão anterior em **Especificação de referência** e a mais recente em **Nova especificação**. Em seguida, escolha **Comparar especificações**. É possível comparar uma especificação OpenAPI em YAML com outra em JSON. Se a ordem estiver invertida, use **Inverter versões**. Os dois documentos são processados no navegador.

## Examine uma alteração no contexto

Escolha **Usar exemplos** e inicie a comparação. A nova versão do exemplo adiciona `POST /books` e altera o esquema reutilizável `Book`. Filtre por **Adições**, **Remoções** ou **Modificações**, ou busque o nome de um endpoint ou componente. Abra um resultado para comparar os valores lado a lado.

## Interprete as diferenças estruturais

A comparação ignora espaços em branco e a ordem das chaves dos objetos. A ordem dos itens de uma lista é mantida. Alterações de descrições e exemplos aparecem junto com as mudanças no contrato da API. Se um esquema compartilhado mudar, a diferença aparece em **Componentes**. Revise as operações que usam esse esquema para avaliar o impacto sobre os clientes da API.

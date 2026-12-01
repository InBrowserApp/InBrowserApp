## Analise cabeçalhos de cache HTTP

Na aba Rede das ferramentas de desenvolvimento do navegador, copie os cabeçalhos de resposta de uma requisição. Você também pode usar a saída de `curl -I` para um endpoint em que o servidor trate HEAD e GET de forma consistente. Cole um cabeçalho por linha. A linha de status HTTP é opcional. Se o texto tiver várias respostas HTTP em sequência, a análise usa a última. O processamento ocorre no seu navegador.

## Compare a validade no cache do navegador e da CDN

Com `Cache-Control: public, max-age=300, s-maxage=3600`, a resposta fica válida por cinco minutos no cache do navegador. Em um cache compartilhado, como uma CDN ou um proxy, ela fica válida por uma hora, pois `s-maxage` tem prioridade nesse caso. Quando nenhuma das duas diretivas de idade se aplica, o analisador calcula a diferença entre `Expires` e `Date`, se ambos estiverem disponíveis.

O prazo é contado a partir da origem da resposta, portanto parte dele pode ter passado quando você a recebe. Consulte `Age` para ver a idade informada por um cache intermediário. Os cabeçalhos descrevem uma política de cache. Para confirmar se a CDN serviu a resposta do cache, consulte os cabeçalhos de resposta ou os logs da CDN. O método da requisição, o status da resposta, a autorização e as configurações da CDN também podem afetar o armazenamento.

## Entenda o armazenamento e a revalidação

`no-store` orienta os caches a não armazenar a resposta. `private` restringe o armazenamento ao cache do próprio usuário. `no-cache` exige uma verificação antes de reutilizar a resposta. Um cache pode usar `ETag` ou `Last-Modified` para fazer essa verificação com uma requisição condicional. Se o conteúdo continuar igual, o servidor pode retornar `304 Not Modified`. Quando `private` ou `no-cache` indica campos entre aspas, os caches que aceitam essa sintaxe podem omitir esses campos. O analisador descreve a resposta com todos os campos incluídos.

`Vary` informa quais cabeçalhos da requisição distinguem variantes de uma resposta. Por exemplo, `Vary: Accept-Encoding` separa as respostas pelas codificações aceitas pelo cliente. Com `Vary: *`, os valores dos cabeçalhos de uma requisição posterior não permitem selecionar uma resposta armazenada. Consulte o [guia de cache HTTP da MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) e o [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

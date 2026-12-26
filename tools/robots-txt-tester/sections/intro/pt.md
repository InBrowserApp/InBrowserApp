## O Googlebot pode rastrear este URL?

Cole as regras do arquivo `/robots.txt` do site, digite um URL completo ou um caminho como `/shop/item` e escolha um nome de rastreador. O resultado é atualizado durante a edição. Use o número da linha para encontrar a regra que determina o resultado. Para criar um arquivo, abra o [gerador de robots.txt](../robots-txt-generator/).

O testador aplica as regras fornecidas ao caminho e à string de consulta. Ele ignora fragmentos como `#reviews`. Não acessa o site, verifica respostas HTTP nem confirma se o arquivo pertence a esse host. Em produção, o esquema, o host e a porta precisam corresponder.

## Qual regra prevalece?

O testador combina grupos com o mesmo token de agente de usuário, sem diferenciar maiúsculas de minúsculas. Ele usa o grupo `*` somente quando não há um grupo correspondente exato. Teste um token de produto como `Googlebot` ou `Bingbot`, e não a string completa de agente de usuário de um navegador. Alguns rastreadores podem usar aliases ou outros grupos alternativos.

Os caminhos diferenciam maiúsculas de minúsculas. O padrão correspondente mais longo prevalece; em caso de empate, `Allow` vence. Por exemplo, `Disallow: /shop/` bloqueia `/shop/item`, mas `Allow: /shop/public/` permite que um rastreador visite `/shop/public/catalog`. Um `Disallow:` vazio não impõe restrições.

Um asterisco corresponde a zero ou mais caracteres. Um cifrão no final marca o fim. Assim, `Disallow: /*.pdf$` bloqueia `/guide.pdf`, mas não corresponde a `/guide.pdf?v=2`. O testador aceita até 500 KiB e avalia `User-agent`, `Allow` e `Disallow`. Outros campos, como `Sitemap`, não determinam o acesso para rastreamento.

## Uma página bloqueada ainda pode aparecer na pesquisa?

Sim. Mecanismos de pesquisa podem descobrir o URL por meio de links. Um rastreador bloqueado pelo robots.txt geralmente não consegue ler a instrução `noindex` de uma página. Use autenticação para conteúdo privado. Consulte as regras de correspondência na [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) e nos [exemplos do Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).

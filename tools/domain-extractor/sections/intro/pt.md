## Extrair domínios de uma coluna de URLs

Cole um endereço web por linha de uma planilha, lista de favoritos ou relatório. A ferramenta remove protocolo, dados de acesso, porta, caminho, consulta e fragmento. Ela mantém a primeira ocorrência de cada domínio na ordem original. Copie os resultados para uma nova coluna ou baixe um arquivo de texto simples.

Por exemplo, `https://shop.example.co.uk/cart?id=42` e `www.example.co.uk` geram um resultado: `example.co.uk`. Ao manter os subdomínios, você obtém dois nomes de host: `shop.example.co.uk` e `www.example.co.uk`. Desative a remoção de duplicatas para manter ocorrências repetidas.

## O que conta como domínio?

Por padrão, o resultado é o domínio registrável, às vezes chamado de domínio raiz. Ele inclui o sufixo público e o rótulo imediatamente à sua esquerda. Usar apenas as duas últimas partes de um nome de host resultaria em `co.uk` para todos os sites sob esse sufixo.

A Public Suffix List incluída também contém sufixos privados. Assim, `alice.github.io` e `bob.github.io` permanecem sites separados. A saída usa letras minúsculas. Nomes internacionais usam [Punycode](/pt/tools/unicode-punycode-converter/) ASCII: `bücher.de` vira `xn--bcher-kva.de`.

## Por que há menos resultados que linhas de entrada?

A ferramenta aceita links HTTP e HTTPS, endereços iniciados por `//` e nomes de host sem protocolo, com caminhos opcionais. Ela ignora linhas vazias, endereços de e-mail e IP, nomes de host inválidos, sufixos sem nome de site e sufixos ausentes da lista incluída. Linhas ignoradas não deixam espaços reservados, mesmo com a remoção de duplicatas desativada. O processamento ocorre no navegador e não verifica se o site existe.

Para links em parágrafos, primeiro [extraia URLs do texto](/pt/tools/url-extractor/). Para o código-fonte de uma página, use o [extrator de links HTML](/pt/tools/html-link-extractor/).

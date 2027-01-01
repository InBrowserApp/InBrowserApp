## Como exportar posts do WordPress para Markdown

No painel do WordPress, abra **Ferramentas → Exportar**. Selecione todo o conteúdo, os posts ou as páginas e baixe o arquivo de exportação. O WordPress chama esse formato XML de **WXR** (WordPress eXtended RSS). Se receber um ZIP, extraia o conteúdo primeiro e abra um XML de cada vez. Para sites grandes, exporte os posts por intervalo de datas.

Busque pelo título para conferir o código Markdown de um post ou de uma página. Copie o texto, baixe um arquivo `.md` ou salve todos os arquivos convertidos em um ZIP. A busca altera apenas a lista da prévia.

## O que cada arquivo contém?

O cabeçalho YAML armazena o título, o tipo de conteúdo, o slug original, a data de publicação, as categorias e as tags quando disponíveis. Por exemplo, um post com o slug `river-walk` pode gerar o arquivo `1-river-walk.md`. O prefixo numérico diferencia arquivos com o mesmo slug.

O conversor transforma os títulos, as listas, os destaques, os links e o código do conteúdo salvo. Um título como `<h2>Trajeto</h2>` vira `## Trajeto`. Confira manualmente os shortcodes, blocos personalizados, tabelas e conteúdos incorporados. O conversor não executa plugins do WordPress nem reproduz temas.

## O que fica fora do ZIP?

São incluídos apenas posts e páginas publicados sem senha. Rascunhos, posts privados, anexos e tipos de post personalizados entram na contagem de itens ignorados. Comentários, senhas e campos personalizados ficam de fora.

Os links das imagens continuam apontando para os locais de origem. Faça um backup separado da mídia antes de encerrar o site. Confira o Markdown e os links antes de publicar o arquivo ou de abri-lo em um visualizador que carregue imagens remotas. Use o [verificador de links locais em Markdown](/pt/tools/markdown-local-link-checker/) depois de mover os arquivos ou o [conversor de HTML para Markdown](/pt/tools/html-to-markdown-converter/) para um único trecho de HTML.

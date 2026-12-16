## Como remover tags HTML

Cole o código-fonte HTML de um CMS, modelo de e-mail ou página da web, ou abra um arquivo local UTF-8 `.html` ou `.htm`. O texto simples é atualizado enquanto você edita. Copie-o para uma nota ou formulário ou baixe um arquivo TXT UTF-8. Se copiou uma seleção formatada de uma página da web, use o [limpador de texto formatado](/pt/tools/rich-text-cleaner/).

O conversor remove tags e decodifica referências de caracteres. Por exemplo, `<p>A &amp; <strong>B</strong></p>` se torna **A & B**. Os parágrafos permanecem separados, `<br>` inicia uma nova linha e as listas mantêm marcadores ou números. Tabulações separam células em tabelas simples. Um bloco `<pre>` mantém espaços e quebras de linha.

## Como manter os endereços dos links

Por padrão, `<a href="/map">Map</a>` se torna **Map**. Ative **Incluir URLs dos links** para obter `Map (/map)`. Endereços relativos continuam relativos. Imagens fornecem seu texto alternativo quando disponível. Para manter títulos e ênfase como formatação, use o [conversor de HTML para Markdown](/pt/tools/html-to-markdown-converter/).

## Por que o texto pode diferir da página da web?

O navegador analisa o código localmente sem renderizar a página, executar scripts ou solicitar recursos vinculados. Ele ignora scripts, estilos, metadados do documento e elementos com o atributo `hidden`. Regras CSS não são avaliadas, então texto oculto por uma folha de estilo pode aparecer. Conteúdo carregado depois por JavaScript pode estar ausente. Trate o resultado como texto simples, pois um exemplo codificado como `&lt;b&gt;` se torna um `<b>` literal.

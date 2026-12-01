## Verifique HTML ou um sitemap XML

Cole a seção head do HTML ou abra um arquivo HTML local para examinar os links para versões alternativas. Informe a URL da página publicada se o HTML não contiver uma URL canônica absoluta. Escolha **Sitemap XML** para verificar as anotações `xhtml:link` de um sitemap. A ferramenta analisa o código fornecido no seu navegador.

## Leia códigos de idioma e URLs alternativas

Use um código de idioma compatível, como `en`, com um código opcional de sistema de escrita ou de região, como em `zh-Hans` ou `en-GB`. Use `x-default` para indicar uma página padrão opcional. Cada link alternativo precisa de uma URL absoluta. Códigos de idioma duplicados na mesma página podem deixar ambígua a versão pretendida.

## Verifique autorreferências e links de retorno

Uma página com hreflang deve incluir um link para ela mesma. Quando o sitemap contém a página alternativa, a ferramenta pode verificar se ela aponta de volta para a página de origem. **Link de retorno não verificado** significa que o código fornecido é insuficiente para verificar esse link. Forneça um sitemap com as duas páginas para compará-las na mesma verificação.

## Revise os resultados antes de publicar

Comece pelas páginas com problemas. Corrija o HTML ou o sitemap de origem e verifique a marcação atualizada. Confirme que cada link alternativo aponta para a versão de idioma publicada que você pretende indicar. [Orientações da Central da Pesquisa Google sobre versões localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)

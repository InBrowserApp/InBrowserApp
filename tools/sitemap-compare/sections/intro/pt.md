## Ver o que mudou no sitemap

Compare sitemaps XML antes e depois de reformular o site, migrar de CMS ou alterar o gerador de sitemaps. Encontre novos URLs, páginas que deixaram de aparecer na lista e endereços que aparecem mais de uma vez em um dos arquivos. A comparação acontece no navegador com os arquivos ou o XML que você fornece.

## Comparar os arquivos antes e depois

Cole o XML original em **Antes** ou selecione **Abrir arquivo XML**. Adicione a versão mais recente em **Depois** e selecione **Comparar sitemaps**. Use **Carregar exemplo** para ver um caso com uma categoria adicionada, uma página antiga removida e um URL que aparece duas vezes.

Em sites grandes, compare dois índices de sitemaps para ver as mudanças na lista de URLs dos sitemaps que eles referenciam. Para verificar páginas individuais, abra o sitemap correspondente em cada versão e compare esses dois arquivos.

## Interpretar as diferenças entre URLs

**Adicionados** e **Removidos** mostram os URLs que só aparecem em uma versão. **Em ambos** lista os que aparecem nas duas. **Duplicados** informa quantas vezes um URL aparece em cada arquivo. Um URL pode, portanto, aparecer nesse grupo e também em outro. Filtre por parte do URL e use **Copiar URLs** para levar a lista filtrada a uma planilha ou lista de verificação da migração.

A comparação lê os valores de `<loc>` e compara o texto completo depois de remover os espaços em branco no início e no fim. Um host diferente ou uma mudança na string de consulta ou na barra final contam como um URL diferente. Alterações em `lastmod` ou em outros campos não afetam os grupos de URLs. Se um URL estiver ausente no novo sitemap, confira se a remoção foi intencional e verifique a página publicada separadamente.

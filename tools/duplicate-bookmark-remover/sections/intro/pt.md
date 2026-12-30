## Como remover favoritos duplicados

Exporte os favoritos como HTML pelo gerenciador do Chrome, menu Favoritos do Edge ou biblioteca do Firefox. Guarde essa exportação como backup. Abra-a aqui para comparar URLs repetidas e revisar títulos e pastas antes de baixar um novo arquivo.

Por padrão, a primeira cópia em cada pasta permanece. Se você salvou a mesma URL duas vezes em **Leitura** e uma em **Trabalho**, o resultado mantém uma em cada pasta. Comparar todas as pastas mantém apenas uma cópia. Primeira e última referem-se à ordem do arquivo, independentemente da data de inclusão.

## Quais URLs contam como duplicadas?

A ferramenta compara o endereço completo após decodificar entidades HTML e remover espaços ao redor. Títulos diferentes podem apontar para a mesma URL. Diferenças de maiúsculas, protocolo, barras finais, parâmetros de consulta ou fragmentos mantêm os links separados. Por exemplo, `https://example.org/guide#setup` e `https://example.org/guide#faq` permanecem distintos.

Apenas favoritos HTTP e HTTPS sem credenciais incorporadas são compatíveis. O novo arquivo preserva pastas aninhadas, ordem dos links, títulos e datas de inclusão válidas. Bookmarklets, arquivos locais, ícones, etiquetas, descrições e separadores ficam de fora. Confira a quantidade de links excluídos antes de usar o resultado.

## Importar o HTML limpo

Use a opção do navegador para importar favoritos de HTML. A importação geralmente os adiciona aos favoritos existentes. Teste em um perfil separado antes de alterar sua coleção principal. A ferramenta não pode editar ou excluir favoritos no navegador.

Para visualizá-los em uma planilha, use [Favoritos para CSV](../bookmarks-to-csv-converter/). Para transformar uma lista de endereços web em arquivo de importação, use o [gerador HTML de favoritos](../bookmarks-html-generator/).

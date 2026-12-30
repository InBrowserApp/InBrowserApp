## Encontre um backup de favoritos do Firefox

Se você ainda tem o perfil do Firefox, abra `about:support` e a pasta do perfil. Procure em `bookmarkbackups` um arquivo como `bookmarks-2026-04-15_120_example.jsonlz4` e copie-o antes de começar. Um backup manual de favoritos `.json` também funciona. Um arquivo de sessão como `recovery.jsonlz4` contém abas e não serve aqui.

## Converta e importe

Escolha ou solte o backup, confira a contagem e a prévia e baixe o HTML. A prévia mostra até 20 links; todos os links compatíveis, duplicatas e a hierarquia de pastas são incluídos.

No Firefox, abra **Gerenciar favoritos → Importar e backup → Importar favoritos de HTML**. A [importação de HTML](https://support.mozilla.org/pt-BR/kb/import-bookmarks-html-file) adiciona favoritos; [Restaurar](https://support.mozilla.org/pt-BR/kb/restore-bookmarks-from-backup-or-move-them) substitui a coleção atual. Importar duas vezes pode criar duplicatas. Também é possível importar o HTML no Chrome ou Edge.

## Conteúdo e privacidade

São preservados a ordem das pastas, títulos, endereços HTTP e HTTPS e datas válidas de criação. Separadores, pesquisas internas, outros esquemas de URL e links com credenciais incorporadas são ignorados; etiquetas, palavras-chave e ícones são omitidos. O processamento é local. Mantenha os dois arquivos privados: endereços podem conter dados pessoais ou tokens de acesso.

Para planilhas, use [Favoritos para CSV](../bookmarks-to-csv-converter/) com o HTML baixado. Para arquivos de perfil Chromium `Bookmarks` ou `Bookmarks.bak`, use [Favoritos do Chrome para HTML](../chrome-bookmarks-to-html-converter/).

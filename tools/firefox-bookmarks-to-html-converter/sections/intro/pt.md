## Onde encontrar um backup de favoritos do Firefox

Abra `about:support` no Firefox e localize a pasta do perfil. Abra `bookmarkbackups` e copie um arquivo `.jsonlz4` com data anterior ao desaparecimento dos favoritos. Você também pode usar um backup manual `.json` da biblioteca. Um arquivo de recuperação de sessão contém abas e não pode ser usado aqui.

## Importar HTML sem restaurar todo o backup

Escolha o backup, confira a prévia e baixe o arquivo HTML. No Firefox, abra Gerenciar favoritos, depois Importar e backup e Importar favoritos de HTML. [Importar HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) adiciona favoritos e pode criar duplicatas. [Restaurar um backup](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) substitui os favoritos existentes.

## O que o HTML contém

A prévia mostra até 20 favoritos. O arquivo HTML mantém os títulos e as datas de criação válidas.

O conversor mantém links HTTP e HTTPS, a ordem das pastas e duplicatas. Ele ignora consultas internas e links com credenciais incorporadas. Marcadores, ícones e separadores não são transferidos. A conversão ocorre neste navegador. URLs podem conter informações privadas, portanto mantenha os dois arquivos seguros.

Use o [conversor de favoritos para CSV](../bookmarks-to-csv-converter/) para revisar os links em uma planilha. Para perfis Chromium, use o [conversor de Chrome e Edge](../chrome-bookmarks-to-html-converter/).

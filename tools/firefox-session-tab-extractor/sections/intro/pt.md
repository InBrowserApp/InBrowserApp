## Como encontrar o backup da sessão do Firefox

Se o Firefox abrir sem suas abas, tente primeiro **Histórico → Restaurar sessão anterior**. Se você tiver um backup e quiser manter as janelas atuais, poderá extrair os endereços salvos como favoritos. A ferramenta lê o arquivo escolhido sem alterar seu perfil do Firefox.

No computador, digite `about:support` no Firefox e abra a pasta do perfil. Em `sessionstore-backups`, procure arquivos como `recovery.jsonlz4`, `recovery.baklz4` e `previous.jsonlz4`. Com o Firefox fechado, você também pode encontrar `sessionstore.jsonlz4` na pasta do perfil. Copie os arquivos para um local seguro antes de reiniciar o Firefox, pois as sessões mais recentes podem substituir os backups.

## Quais abas são recuperadas?

Escolha uma cópia do backup ou uma sessão do Firefox em formato JSON sem compactação. A prévia mostra até 20 abas. Cada janela salva recebe uma pasta numerada, como `Firefox 1`. Se você visitou A, B e C na mesma aba e voltou para B, só B aparece. Duas abas exibindo B geram dois favoritos.

A exportação mantém os links HTTP e HTTPS na ordem das abas. Ela ignora páginas internas, arquivos locais e URLs com credenciais de acesso incorporadas. Abas fechadas, janelas fechadas ou privativas e o restante do histórico de cada aba ficam de fora. O HTML não restaura logins, formulários nem grupos de abas.

## Como abrir as páginas recuperadas

Baixe `bookmarks.html`. No Firefox, selecione **Gerenciar favoritos → Importar e backup → Importar favoritos de HTML…**. A importação adiciona favoritos. Importar duas vezes cria duplicatas. Mantenha o backup e o HTML em sigilo, pois os títulos das páginas e as URLs podem conter informações pessoais.

Um arquivo da pasta `bookmarkbackups` contém os favoritos salvos em vez das abas abertas. Para esse arquivo, use o [conversor de favoritos do Firefox para HTML](/pt/tools/firefox-bookmarks-to-html-converter/). Para colocar os links recuperados em uma planilha, use o [conversor de favoritos para CSV](/pt/tools/bookmarks-to-csv-converter/) com o HTML baixado.

## Como exportar playlists do Spotify para CSV

Faça login no Spotify e abra as configurações de privacidade da conta. Na seção **Baixar seus dados**, solicite os **Dados da conta**. Quando o download estiver pronto, abra o ZIP aqui. Se já extraiu os arquivos, selecione de uma só vez todos os arquivos de playlists do mesmo download, como `Playlist1.json` e `Playlist2.json`. Nem o link de uma playlist pública nem um arquivo do histórico de reprodução contêm os dados necessários.

Escolha todas as playlists ou apenas uma e baixe o CSV. O arquivo registra os metadados no momento da exportação. Ele não contém áudio nem altera nada no Spotify. O processamento ocorre no navegador. Confira os nomes das playlists e os títulos antes de compartilhar a planilha.

## Como a planilha preserva a ordem das playlists

Cada item ocupa uma linha, inclusive as músicas repetidas. Se uma música aparece em primeiro e quarto lugar, o CSV mantém as duas posições. Para recuperar a ordem original depois de classificar a planilha, ordene os números do menor para o maior, primeiro por `playlist_number` e depois por `position`. O número da playlist diferencia listas com o mesmo nome nesta conversão.

O arquivo inclui títulos, artistas ou nomes dos podcasts, álbuns, datas de inclusão e URIs do Spotify, quando disponíveis. Exportações antigas e músicas locais podem ter menos detalhes. Os campos sem dados ficam em branco. Um item não reconhecido mantém sua posição com o tipo `unknown`. Playlists vazias não geram linhas. Para ver o que você ouviu, [converta o histórico de reprodução do Spotify para CSV](/pt/tools/spotify-history-to-csv/).

## Abrir o arquivo no Excel ou no Planilhas Google

Se as colunas não se separarem automaticamente, importe o arquivo em UTF-8 com a vírgula como delimitador. Um apóstrofo protege o texto que poderia ser executado como fórmula. Para contar quantas vezes uma música aparece nas playlists, agrupe as linhas por `spotify_uri` e exclua os valores em branco. Use o [conversor de CSV para XLSX](/pt/tools/csv-to-xlsx-converter/) para salvar uma pasta de trabalho.

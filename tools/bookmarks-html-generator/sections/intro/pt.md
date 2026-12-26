## Transforme uma lista de URLs em favoritos do navegador

Cole um endereço completo da web por linha ou abra um arquivo TXT, CSV ou TSV em UTF-8. Em uma lista simples, cada URL é usada como título do favorito. Para nomear os links e organizá-los em pastas, copie uma tabela do Excel ou Google Sheets, incluindo a linha de cabeçalho.

### Converta CSV em favoritos com pastas

Use os nomes de coluna `URL`, `Title` e `Folder` em qualquer ordem. Apenas `URL` é obrigatório. Separe as colunas com vírgulas, ponto e vírgula ou tabulações. Em um arquivo separado por vírgulas, coloque títulos que contenham vírgulas entre aspas duplas.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Isso cria uma pasta Work com News e uma subpasta Reading com o guia. Use `/` entre nomes de pastas, até 20 níveis. Deixe a pasta em branco para um favorito no nível principal. Caminhos iguais compartilham uma pasta. URLs repetidas são mantidas para que o mesmo recurso apareça em pastas diferentes.

### Importe o arquivo HTML baixado

Confira os registros ignorados antes de baixar `bookmarks.html`. Apenas URLs HTTP e HTTPS completas sem credenciais incorporadas são aceitas. A prévia mostra até 50 favoritos. O download contém todos os favoritos aceitos no formato Netscape Bookmarks HTML.

No Chrome ou Edge em um computador, abra o gerenciador de favoritos e escolha importar de um arquivo HTML. No Firefox, abra «Gerenciar favoritos», depois «Importar e backup» e «Importar favoritos de HTML». Importar novamente pode criar duplicatas.

Para reunir endereços de notas, [extraia URLs do texto](/pt/tools/url-extractor/). Para conferir uma planilha antes da importação, abra o [editor CSV](/pt/tools/csv-editor/).

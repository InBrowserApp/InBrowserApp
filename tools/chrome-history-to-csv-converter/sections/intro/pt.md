## Como exportar o histórico do Chrome para CSV

No Google Takeout, selecione Chrome e inclua o histórico. Baixe e extraia o arquivo, depois escolha o JSON do histórico na pasta do Chrome. Ele costuma se chamar `History.json`. O conversor procura a lista `Browser History`, então o nome pode variar. Ele não lê ZIP, banco de dados do perfil Chrome nem exportação da Minha atividade do Google.

Confira a prévia e baixe o CSV. Cada visita ocupa uma linha na ordem original; visitas repetidas permanecem separadas. No Excel ou outra planilha, agrupe por `hostname` para contar visitas ou ordene por `visited_utc` para reconstruir uma linha do tempo. Visitas não medem o tempo gasto em uma página.

## O que significam as colunas?

- `visited_utc` converte `time_usec` de microssegundos desde a época Unix. Por exemplo, `1704067200123456` vira `2024-01-01T00:00:00.123456Z`. Importe ambas as colunas como texto para preservar todos os dígitos no Excel.
- `hostname` mantém subdomínios. Para `https://docs.example.org/guide` é `docs.example.org`. Endereços sem host reconhecível deixam a célula vazia e não contam entre os nomes únicos.
- `title` e `url` identificam a página. `page_transition` descreve como o Chrome registrou a visita, como `LINK` ou `TYPED`. Títulos e transições ausentes ficam em branco.

## O histórico de navegação é privado?

O processamento é local. O conversor nunca busca páginas nem ícones e omite IDs de cliente. O CSV UTF-8 usa vírgulas e acrescenta apóstrofo inicial a textos que possam parecer fórmulas. Confira URLs completas e títulos antes de compartilhar: eles podem conter pesquisas, links privados ou dados de conta.

Para favoritos salvos use [Favoritos para CSV](/pt/tools/bookmarks-to-csv-converter/). Para filtrar linhas antes de compartilhar, abra o resultado no [editor CSV](/pt/tools/csv-editor/).

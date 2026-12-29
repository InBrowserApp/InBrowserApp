## Como exportar o histórico do navegador para CSV

Use uma cópia do seu próprio perfil de navegador de computador. Encontre primeiro a pasta do perfil e feche completamente esse navegador antes de copiar o banco. Caso contrário, visitas recentes podem permanecer em um registro separado de gravação antecipada. Abra esta ferramenta novamente e escolha a cópia.

- **Chrome ou Edge** — Encontre o caminho do perfil em `chrome://version` ou `edge://version`. Copie dessa pasta o arquivo `History` sem extensão.
- **Firefox** — Abra `about:support` e encontre a pasta do perfil. Copie `places.sqlite`. Apenas visitas são exportadas, não favoritos.

Para um JSON do Google Takeout, use [Histórico do Chrome para CSV](../chrome-history-to-csv-converter/). Para favoritos exportados em HTML, use [Favoritos para CSV](../bookmarks-to-csv-converter/).

## O que cada linha representa?

Cada visita registrada ocupa uma linha, da mais recente para a mais antiga. Duas visitas à mesma página geram duas linhas. O título vem do registro da página e pode ter mudado desde a visita. A visita informa quando a página foi aberta, não quanto tempo você passou nela.

O conversor considera as datas iniciais diferentes usadas por Chromium e Firefox. Por exemplo, `visited_utc` pode mostrar `2024-01-01T00:00:00.123456Z`. Importe essa coluna como texto no Excel para preservar as seis casas decimais. Agrupe por `hostname` para contar visitas por host.

## Antes de compartilhar o CSV

O banco fica neste navegador. O CSV inclui endereços completos que podem conter pesquisas, links privados ou dados da conta. Revise as colunas `url` e `title` no [editor CSV](../csv-editor/) antes de compartilhar. Texto que possa ser interpretado como fórmula recebe um apóstrofo inicial.

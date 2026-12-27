## Abrir um arquivo HAR no Excel ou Google Sheets

Abra o painel de rede nas ferramentas de desenvolvedor do navegador. Recarregue a página ou repita a ação que deseja medir e exporte a gravação como arquivo HAR. Use a exportação sem dados sensíveis quando disponível. Solte o arquivo aqui, confira a prévia e baixe o CSV em UTF-8. Escolha a vírgula como separador ao importá-lo para uma planilha.

Um HAR (HTTP Archive) armazena solicitações de rede como JSON aninhado. Cada item em `log.entries` se torna uma linha CSV na ordem original. Solicitações repetidas e redirecionamentos permanecem separados. Os limites são 20 MiB e 20000 solicitações.

## Encontrar solicitações lentas ou grandes

Ordene `duration_ms` do maior para o menor para identificar as solicitações mais lentas. Para comparar o tráfego, some os valores disponíveis de `transfer_bytes` por `host`. Por exemplo, se uma solicitação levou 850 ms e `wait_ms` foi 700, a maior parte do tempo foi gasta aguardando o início da resposta.

- **Tempos**. As colunas de fase usam milissegundos. O tempo TLS em `ssl_ms` está incluído em `connect_ms`. Somar os dois o conta duas vezes. As solicitações podem se sobrepor, então somar suas durações pode superestimar o tempo de carregamento.
- **Tamanho**. `body_bytes` mede o corpo da resposta registrado e `content_bytes` seu tamanho decodificado. `transfer_bytes` fica disponível quando o navegador registrou `_transferSize`. Medições ausentes e valores negativos de substituição ficam em branco. Zero continua zero.
- **Status**. O status 0 significa que nenhum status de resposta HTTP foi registrado. Use o [Analisador de rede HAR](../har-analyzer/) para examinar uma solicitação no gráfico em cascata.

## O que o CSV omite

A exportação omite cabeçalhos, cookies, corpos de solicitação e resposta, credenciais de URL, strings de consulta e fragmentos. Host e caminho são preenchidos apenas para URLs HTTP e HTTPS válidas. Caminhos ainda podem conter nomes ou IDs de contas. Revise o CSV antes de compartilhar. Um apóstrofo inicial protege texto que uma planilha poderia interpretar como fórmula.

Para compartilhar uma gravação em formato HAR, use o [Limpador de arquivos HAR](../har-sanitizer/). Para comparar dois carregamentos de página, use [Comparar arquivos HAR](../har-compare/).

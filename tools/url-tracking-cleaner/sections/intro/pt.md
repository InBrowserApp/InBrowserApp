## Como remover parâmetros de rastreio de uma ligação

Cole um endereço HTTP ou HTTPS em **Ligações a limpar**. Para limpar vários URL, coloque um por linha. O resultado é atualizado enquanto escreve e mostra o número e os nomes dos parâmetros removidos. Selecione **Copiar resultado** para copiar a lista. A ferramenta edita o texto no navegador sem abrir as ligações.

## Que parâmetros de rastreio são removidos?

A ferramenta remove etiquetas de campanha comuns como `utm_source` e `utm_campaign`, IDs de cliques em anúncios como `fbclid` e `gclid` e alguns identificadores de partilha em sites como YouTube, Instagram, Spotify e Bilibili. Por exemplo, `https://example.com/search?q=coffee&utm_source=newsletter#results` torna-se `https://example.com/search?q=coffee#results`. O termo de pesquisa e o fragmento continuam a apontar para os mesmos resultados.

## O que permanece num URL limpo?

A ferramenta preserva o caminho, o fragmento e a escrita, codificação e ordem dos parâmetros de consulta mantidos. Isto inclui marcas temporais do YouTube e parâmetros de sites desconhecidos. URL com campos de assinatura comuns como `X-Amz-Signature` ou `sig` permanecem intactos, pois alterar a consulta pode impedir o acesso. Endereços não suportados e outras linhas não vazias permanecem como foram introduzidos.

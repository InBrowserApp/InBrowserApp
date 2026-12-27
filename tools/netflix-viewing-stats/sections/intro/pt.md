## Como baixar seu histórico Netflix

Abra sua conta Netflix em um navegador. Em Perfis, escolha o perfil que deseja analisar e abra “O que foi assistido”. Role até o fim e selecione Baixar todos. Siga as [instruções da Netflix](https://help.netflix.com/pt/node/101917) se os nomes dos menus forem diferentes. Abra aqui o CSV gerado, geralmente `NetflixViewingHistory.csv`. Não é preciso conectar a conta.

Use o arquivo de um único perfil com cabeçalho, título e data nessa ordem. A exportação maior dos dados da conta chamada `ViewingActivity.csv` tem outro formato. Abra um arquivo por vez. A análise é local e limpar o relatório o remove da página.

## Explore seu ano de visualização

Compare contagens anuais ou escolha um ano para ver os meses. Expanda uma data movimentada para ver até dez entradas daquele dia. O resumo inclui até cinco datas mais movimentadas e coloca a mais recente primeiro em caso de empate. A cópia do resumo omite os títulos.

Três episódios na sexta-feira e um filme no sábado resultam em quatro entradas, dois dias ativos e uma sequência de dois dias. Uma linha repetida adiciona uma entrada, mas não um novo título ou dia. Os títulos são comparados integralmente após remover espaços externos. O arquivo não contém duração e não informa horas assistidas nem se você terminou um filme.

## Datas e sequências

A maior sequência conta dias corridos consecutivos com pelo menos uma entrada. Ela pode atravessar o ano novo quando todos os anos estão selecionados. Escolher um ano limita a sequência a ele.

Se `03/04/24` puder significar 4 de março ou 3 de abril e o restante do arquivo não esclarecer a ordem, escolha mês ou dia primeiro. Anos de dois dígitos são lidos como 2000–2099. Para exportações editadas, use o [conversor de formato de data](/pt/tools/date-format-converter/) e o [editor CSV](/pt/tools/csv-editor/) para conferir as colunas.

## Como ver suas estatísticas do Letterboxd

Exporte seus dados nas [configurações de dados do Letterboxd](https://letterboxd.com/settings/data/). Descompacte o ZIP e escolha `diary.csv` na pasta principal. O arquivo fica no navegador. Você também pode carregar o exemplo e testar os gráficos sem uma conta.

Escolha um ano para ver os doze meses, inclusive aqueles sem sessões. Copie o resumo para o seu diário de cinema. Ele traz contagens e notas, sem títulos de filmes nem tags.

## O que conta como uma sessão?

Cada registro conta uma vez. Dois filmes registrados no sábado somam duas sessões em um dia. Se você rever um deles no domingo e registrar a sessão, o total passa a três sessões em dois dias. Só conta como filme revisto quando a coluna `Rewatch` contém `Yes`.

Os gráficos usam `Watched Date` no formato `YYYY-MM-DD`. Se uma planilha mudou as datas para valores como `03/04/21`, indique se o mês ou o dia vem primeiro. Anos com dois dígitos correspondem ao período de 2000–2099. Na dúvida, reabra o CSV original do ZIP. Um filme visto em 31 de dezembro e registrado em 2 de janeiro entra em dezembro. `Date` indica a data do registro e `Year` o ano de lançamento do filme. Registros sem data de exibição válida entram no total de sessões, mas não somam dias.

## Como a nota média é calculada

Só contam notas de meia estrela a cinco estrelas em intervalos de meia estrela. Com 4 estrelas, 3½ estrelas e uma sessão sem nota, a média das duas notas é 3,75. A distribuição mostra quantas vezes você deu cada nota.

`watched.csv` e `ratings.csv` não contêm o mesmo histórico do diário. Para analisar a atividade exportada da Netflix, use [Estatísticas de visualização Netflix](../netflix-viewing-stats/).

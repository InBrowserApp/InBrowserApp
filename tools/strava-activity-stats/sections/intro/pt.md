## Como obter seu histórico de atividades do Strava

No site do Strava, acesse **Configurações → Minha conta**. Na seção para baixar os dados da conta, selecione **Começar** e solicite o arquivo. Acesse o link recebido por e-mail, descompacte o arquivo e escolha `activities.csv` na pasta principal. Um arquivo GPX isolado ou uma planilha com colunas renomeadas não funciona.

O arquivo é processado neste navegador. Você não precisa fazer login nem conectar sua conta aqui. O resumo não inclui nomes, descrições nem trajetos das atividades. Confira os números e os nomes dos tipos de atividade antes de compartilhar uma cópia.

## Compare anos e esportes

Selecione um ano para ver a distribuição das atividades por esporte ou escolha um esporte para comparar os anos. Combine os filtros para analisar uma única temporada de corrida ou ciclismo. O ano vem da data exportada, sem ajustes de fuso horário. Cada linha conta uma vez, mesmo que duas linhas descrevam o mesmo treino.

Por exemplo, uma corrida de 5 km e uma pedalada de 20 km somam 25 km, cerca de 15,53 milhas. Se você selecionar apenas corrida, o total será de 5 km. Para examinar um trajeto específico, abra o arquivo correspondente no [visualizador de arquivos FIT](../fit-viewer/).

## Quais medidas entram no cálculo?

A exportação padrão tem duas colunas de distância. A ferramenta usa a segunda, em metros, para evitar o valor arredondado exibido na tela. O tempo em movimento soma os segundos em que você se movimentou, exclui as paradas registradas pelo Strava e aparece no formato `hh:mm:ss`. O ganho de elevação soma os metros de subida sem descontar as descidas. Os totais são convertidos antes do arredondamento.

Linhas sem ID numérico da atividade, ano de quatro dígitos ou tipo de atividade são ignoradas. Medidas ausentes ou inválidas ficam de fora apenas dos respectivos totais. Um treino estacionário pode contar como atividade sem acrescentar distância. Para relacionar tempo e distância em uma única corrida, use a [calculadora de ritmo de corrida](../running-pace-calculator/).

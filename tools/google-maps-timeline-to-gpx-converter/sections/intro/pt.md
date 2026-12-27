## Como converter a Linha do tempo do Google Maps em GPX

Use a exportação da Linha do tempo no telefone. No Android, procure Linha do tempo em Localização nas Configurações.

**iPhone** · Google Maps → Configurações → Localização e privacidade / Conteúdo pessoal

Os nomes dos menus variam conforme a versão. Abra aqui o arquivo `Timeline.json` ou `location-history.json`. O conversor o lê localmente sem solicitar um mapa.

Deixe as datas em branco para o arquivo inteiro ou escolha uma data inicial ou final e aplique o intervalo. Ambas as datas são inclusivas e usam UTC. Confira o intervalo e baixe a trilha GPX 1.1. Você pode examiná-la no [visualizador GPX](/pt/tools/gpx-viewer/) ou [convertê-la em CSV](/pt/tools/gpx-to-csv-converter/) para uma planilha.

## Quais posições e horários são incluídos?

O conversor lê amostras `timelinePath` de `semanticSegments` ou de uma lista de entradas no nível principal. Algumas exportações guardam um ponto como `35.68°, 139.76°` com seu próprio horário. Outras usam `geo:35.68,139.76` e um deslocamento em minutos desde o início do segmento.

Por exemplo, um segmento que começa em `2024-03-01T00:55:00+01:00` começa às 23:55 UTC de 29 de fevereiro. Um ponto dez minutos depois cai em 1º de março às 00:05 UTC. Um filtro para 1º de março inclui apenas o ponto posterior.

## Por que há lacunas na trilha?

Cada caminho permanece separado. Um ponto inválido ou filtrado também inicia uma quebra. Visitas, resumos de atividades e dados antigos `Records.json` do Takeout são excluídos. O conversor não adivinha posições ausentes nem reconstrói estradas entre amostras.

O arquivo baixado pode revelar sua casa ou local de trabalho. Use o [cortador de trilhas GPX](/pt/tools/gpx-track-trimmer/) para remover extremidades sensíveis antes de compartilhar.

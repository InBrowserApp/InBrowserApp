## Accenten van Latijnse letters verwijderen

Plak een lijst of alinea en kopieer het resultaat. Zo wordt `Crème brûlée, São Paulo, Hà Nội` omgezet naar `Creme brulee, Sao Paulo, Ha Noi`. Hoofdletters, kleine letters, leestekens en regeleinden blijven behouden. De omzetting gebeurt in je browser.

Dit kan helpen om namen in spreadsheets te vergelijken of zoektermen voor te bereiden voor een systeem dat accenten negeert. Bewaar de oorspronkelijke spelling voor weergave. Verschillende woorden zoals het Spaanse `año` en `ano` kunnen identiek worden. Controleer daarom overeenkomsten voordat je records samenvoegt.

## Waarom blijven sommige letters hetzelfde?

Letters zoals `ø` en `ł` worden in Unicode niet opgesplitst in een basisletter en een accent. Schakel de extra vervangingen in om `Łódź` te veranderen in `Lodz` en `Straße` in `Strasse`. Deze optie gebruikt de volgende benaderingen, waar van toepassing ook voor hoofdletters.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Deze vervangingen garanderen geen ASCII-uitvoer. Andere schriftsystemen en emoji blijven intact. Gebruik de [sluggenerator](../slug-generator/) voor een URL-onderdeel in kleine letters met scheidingstekens.

## Waarom twee identieke accenten verschillend opgeslagen kunnen zijn

De letter `é` kan één teken zijn of een `e` gevolgd door een combinerend accent aigu. De tool gebruikt canonieke Unicode-decompositie om accenten van Latijnse letters te scheiden en de tekens in beide schrijfwijzen te verwijderen. Probeer de [Unicode-normalisator](../unicode-normalizer/) om de codepunten te vergelijken zonder accenten te verliezen.

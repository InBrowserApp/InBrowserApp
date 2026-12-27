## Audacity-labels omzetten naar hoofdstuktijdstempels

Exporteer in Audacity een labelspoor als standaard TXT-bestand. Open het hier of plak de regels. De converter herkent het formaat aan de eerste niet-lege regel en behoudt de oorspronkelijke volgorde. Alles gebeurt in je browser.

In een [standaard Audacity-labelbestand](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) scheiden tabs de beginseconden, eindseconden en optionele tekst. Een puntlabel heeft gelijke tijden. Een bereik eindigt later. Het volgende bereik begint bij 65.25 seconden.

```text
65.250000	80.500000	Opnametips
```

Het resultaat is `01:05.25–01:20.5 Opnametips`. Kies beginnen in hele seconden om `01:05 Opnametips` voor een beschrijving te krijgen. Het einde vervalt en de begintijd wordt naar beneden afgerond. Bewaar het origineel voor nauwkeurige tijden.

## Tijdstempels importeren in Audacity

Plak één item per regel, zoals `00:00 Welkom` of `1:02:03 Vragen`. Verbind voor een bereik de twee tijden zonder spaties met een koppelteken of een en-streepje. Gebruik maximaal zes decimalen. Download het TXT-bestand en importeer het als labels in Audacity. Hoofdstukbeginnen worden puntlabels.

Gebruik echte tabs tussen de kolommen. Gebruik standaardexports zonder frequentierijen. Audiobestanden, projectbestanden en SRT-ondertitelblokken vallen buiten dit formaat.

## Voor het publiceren van hoofdstukken

Begin voor [YouTube-hoofdstukken](https://support.google.com/youtube/answer/9884579) bij `00:00`, geef minstens drie oplopende tijdstempels op en houd minstens tien seconden per hoofdstuk aan, ook voor het laatste. Controleer de eindduur aan de hand van de video. Stuur hoofdstukbeginnen voor podcastnotities en JSON naar de [podcast-hoofdstukgenerator](/nl/tools/podcast-chapter-generator/).

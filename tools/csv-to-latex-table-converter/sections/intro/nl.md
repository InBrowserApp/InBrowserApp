## Van CSV of Excel naar een LaTeX-tabel

Plak CSV of cellen uit Excel of Google Spreadsheets, of open een CSV- of TSV-bestand in UTF-8. De omzetter herkent komma’s, tabs, puntkomma’s en verticale strepen. Klopt het aantal kolommen niet, kies dan zelf het scheidingsteken. Bij een hele werkmap kun je eerst [een werkblad als CSV exporteren](../spreadsheet-data-export/).

Kies één uitlijning voor alle kolommen. Met kolomkoppen wordt de eerste rij vet en komt er een lijn onder. Plak de code in de hoofdtekst of sla hem op als `table.tex` en voeg hem in met `\input{table.tex}`. Het bestand bevat alleen een `tabular`‑fragment. Plaats dit in een `table`‑omgeving voor een bijschrift of nummer.

## Wat gebeurt er met speciale tekens?

De gegevensrij `"Research & development",25%` wordt `Research \& development & 25\% \\`. Het eerste &-teken verschijnt als tekst, het tweede scheidt de kolommen. Aanhalingstekens rond velden verdwijnen bij het inlezen. Voorloopnullen in waarden zoals `0012` blijven staan.

Dollartekens, lage streepjes en backslashes gelden als tekst. Regeleinden binnen aanhalingstekens worden spaties. Voeg formules achteraf toe. Gebruik voor meerdere talen bijvoorbeeld XeLaTeX met lettertypen die de tekens ondersteunen.

## Standaardlijnen of booktabs?

Standaard volstaat `\hline` zonder extra pakket. Voor meer witruimte en verschillende lijndiktes zoals in wetenschappelijke artikelen schakel je **booktabs** in en zet je `\usepackage{booktabs}` vóór `\begin{document}`. De code gebruikt bovenaan `\toprule`, onder de koppen `\midrule` en onderaan `\bottomrule`.

Lange tekst loopt niet vanzelf door op een nieuwe regel en de tabel wordt niet automatisch verdeeld over pagina’s. Verwijder overbodige kolommen in de [CSV-editor](../csv-editor/) en bekijk het resultaat in je document of in het [LaTeX-voorbeeld](../latex-previewer/).

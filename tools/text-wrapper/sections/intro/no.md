## Sett inn faste linjeskift etter antall tegn

Lim inn ren tekst og velg antall tegn per linje. De **faste linjeskiftene** blir med når du kopierer teksten eller laster ned UTF-8-filen. På smale skjermer kan du rulle sidelengs i forhåndsvisningen. Da tilsvarer hver synlige linje én linje i resultatet.

Prøv 72 tegn i brødteksten i en Git-commitmelding, 78 i en e-post i ren tekst eller 80 i en README-fil. Dette er veiledende tall. Verktøyet teller synlige tegn (grafemklynger). En bokstav med aksent eller en familieemoji kan telle som ett tegn selv om den består av flere kodepunkter. Et bredt tegn kan oppta to kolonner i terminalen.

## Hvor brytes linjene?

Med en grense på 9 tegn deles `one two three` i `one two` på første linje og `three` på andre. Linjen brytes helst ved mellomrom eller tabulatorer. Disse fjernes i starten og slutten av linjen, og flere på rad blir til ett mellomrom. Det kan endre innrykk i kildekode og forskyve kolonner i tabeller.

Eksisterende linjeskift beholdes som standard. Limer du inn et avsnitt fra en PDF, kan du slå sammen linjene først. Enkeltstående linjeskift erstattes med mellomrom, og tomme linjer mellom avsnitt beholdes.

Slå av orddeling for å beholde en lang URL eller identifikator på en egen linje. Linjen kan da bli lengre enn grensen. Bruk [Fjern linjeskift](../remove-line-breaks/) for å ta bort linjeskift uten å legge til nye. Bruk [Del opp tekst](../text-splitter/) for å sende en lang melding i flere deler.

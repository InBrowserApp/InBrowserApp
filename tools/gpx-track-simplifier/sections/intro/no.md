## Slik reduserer du en GPX-fil til 500 sporpunkter

Hvis GPS-enheten godtar 500 sporpunkter og filen inneholder 5 000, skriver du 500 som grense. Antallet dekker alle spor i filen samlet. Ruter og veipunkter er separate og teller ikke med.

Bytt mellom originalt og forenklet spor på kartet. Kontroller skarpe svinger, hårnålssvinger og kryss før nedlasting. Hvis linjen kutter en sving, øk grensen eller [del sporet](../gpx-track-merge-split/) i mindre filer. Den viste avstanden følger den horisontale banen mellom koordinatene og utelater opphold mellom segmenter.

## Hvilke punkter beholdes?

Verktøyet fjerner først punkter som bidrar lite til sporformen, før mer markerte svinger fjernes. Det beholder første og siste punkt i hvert segment. En lukket løkke trenger ekstra punkter for å vise veien bort fra start og tilbake. Minimumet avhenger av filen.

Beholdte punkter beholder opprinnelige koordinater, høyde, tidsstempler og utvidelsesdata. Når et punkt fjernes, forsvinner også lagret puls, tråkkfrekvens og andre målinger der. Behold originalen for treningsanalyse. Enhetens sammendrag kan fortsatt beskrive hele opptaket.

## Skjuler forenkling posisjonen min?

Nei. Ruter, veipunkter og metadata blir i filen, og sporet kan fortsatt avsløre hjemmet ditt. Bruk [GPX-sportrimmeren](../gpx-track-trimmer/) til å fjerne starten eller slutten før deling. Kontroller den eksporterte filen i [GPX-viseren](../gpx-viewer/).

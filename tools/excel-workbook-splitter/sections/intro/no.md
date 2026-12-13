## Del Excel-ark i separate filer

Velg en lokal `.xlsx`-arbeidsbok. Kontroller arknavn og brukte områder, og velg fanene du trenger. Én valgt fane lastes ned som én XLSX-fil. Flere faner lastes ned som én ZIP med en egen arbeidsbok per ark. Hvis du for eksempel velger January og February, får du `January.xlsx` og `February.xlsx`.

Hver fil har ett synlig regneark med det opprinnelige fanenavnet. Verktøyet justerer filnavn som inneholder reserverte tegn eller ellers ville kollidert. Den opprinnelige arbeidsboken blir uendret på enheten din.

## Hva skjer med formler?

Hver ny arbeidsbok inneholder lagrede celleverdier. En formel som viser til en annen fane, beholder det sist lagrede resultatet, slik at du kan dele et sammendrag uten kildearket. Selve formelen fjernes. Nettleseren beregner ikke arbeidsboken på nytt. Hvis resultater mangler, blir cellene tomme. Beregn og lagre på nytt i Excel før du deler opp hvis verdiene må oppdateres.

## Hva bør du kontrollere før deling?

Bare synlige regneark er valgt i utgangspunktet. Et skjult eller svært skjult ark blir synlig hvis du velger å eksportere det. **Skjulte rader og kolonner tas med.** Kontroller de eksporterte dataene, inkludert lagrede resultater fra andre ark, før du sender dem.

Tekst, tall, datoer, vanlige tallformater og sammenslåtte celler beholdes. Farger, skrifttyper, diagrammer, bilder, kommentarer, lenker og arbeidsbokinnstillinger utelates. Verktøyet godtar ukrypterte XLSX-arbeidsbøker. For en eldre fil bruker du først [XLS til XLSX](../xls-to-xlsx-converter/).

Bruk [eksport av regnearkdata](../spreadsheet-data-export/) for å eksportere én CSV per ark. Bruk [CSV-deleren](../csv-splitter/) for å dele én tabell etter antall rader eller størrelse.

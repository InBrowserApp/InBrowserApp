## Slik kombinerer du Excel-regneark

Åpne en XLSX-arbeidsbok og velg arkene som skal tilføyes. Kontroller antall rader og den første posten fra hvert valgte ark. Slå på navn på kildeark hvis du vil spore hver rad tilbake til arket, og last deretter ned den kombinerte arbeidsboken.

Radene følger den opprinnelige rekkefølgen på arkene. Dupliserte poster beholdes. Bruk [Slå sammen Excel-filer](../merge-excel-files/) for først å kombinere separate filer. Bruk [Del opp Excel-arbeidsbok](../excel-workbook-splitter/) for å dele en arbeidsbok i enkeltfiler.

## Hva skjer hvis kolonnene er forskjellige?

Den første raden som ikke er tom, i hvert ark gir overskriftene. Hvis januar har `ID, Item, Units` og februar har `Item, ID, Region`, får resultatet `ID, Item, Units, Region`. ID-ene fra februar havner under ID-ene fra januar, og manglende felt forblir tomme. Den valgfrie kolonnen `source_sheet` angir kildearket. Et suffiks hindrer navnekonflikter.

Bruk én tabell per ark med unike tekstoverskrifter. Mellomrom først og sist ignoreres, men `SKU` og `sku` er ulike kolonner. Fjern tittelrader, opphev sammenslåtte celler og navngi kolonner uten overskrift. Tomme rader hoppes over. Fjern markeringen av sammendragsark for å unngå at totalsummer tas med som poster.

## Hva inneholder nedlastingen?

Den nye XLSX-filen inneholder verdier og tallformater. Formler erstattes med de sist lagrede resultatene. Beregn og lagre filen i Excel først hvis resultater mangler eller er utdaterte. Diagrammer, stiler, kommentarer og lenker utelates.

Skjulte ark utelates. **Skjulte rader og kolonner på valgte ark blir synlige.** Kontroller resultatet før du deler det. Arbeidsboken behandles lokalt i nettleseren.

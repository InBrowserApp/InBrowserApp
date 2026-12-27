## Se leseåret ditt

På [eksportsiden til Goodreads](https://www.goodreads.com/review/import) velger du **Export Library**. Når nedlastingen er klar, lagrer du `goodreads_library_export.csv` og åpner den her. Bruk originalfilen slik at et regnearkprogram ikke endrer datoene. Anmeldelsene og de private notatene dine blir i nettleseren.

Sammenlign antall bøker mellom år, og velg et år for å se alle de tolv månedene, også måneder uten fullførte bøker. Kopier sammendraget til en lesedagbok eller bruk [leseplankalkulatoren](/no/tools/reading-plan-calculator/) til å planlegge neste bok.

## Hvilke bøker telles?

Hver rad med `read` i `Exclusive Shelf` telles én gang, selv om `Read Count` er høyere. Eksporten har ikke en egen dato for hver gjenlesning. En bok med manglende eller ugyldig `Date Read` telles i totalsummen og vises under **Ingen fullføringsdato**. Datoen boken ble lagt til i biblioteket kan være flere år eldre og brukes aldri som erstatning.

Hvis du for eksempel fullførte to bøker i januar og en tredje mangler dato, er totalsummen tre, mens januar viser to. Kontroller datoene i [CSV-redigereren](/no/tools/csv-editor/) hvis et år ser ufullstendig ut.

## Hvordan sider, vurderinger og forfattere telles

Sidetotalen summerer positive heltall fra `Number of Pages`. Hvis de tre bøkene har 240, 310 og ukjent antall sider, er summen **550 sider fra to bøker**. Gjennomsnittet bruker `My Rating` fra 1 til 5. Vurderingene 5, 4 og 0 gir **4,5 av 5** fordi null betyr ikke vurdert.

Forfatterlisten viser opptil fem navn fra `Author`, rangert etter antall leste bøker. Ulike skrivemåter telles separat. Medforfattere som bare står i `Additional Authors`, er ikke med.

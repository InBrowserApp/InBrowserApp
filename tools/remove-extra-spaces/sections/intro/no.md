## Fjern ekstra mellomrom uten å miste linjeskift

Lim inn tekst fra en nettside, en PDF eller et regneark. Som standard fjernes mellomrom først og sist på hver linje, og flere vanlige mellomrom på rad blir til ett. For eksempel blir `Grønn   te` til `Grønn te`. Rekkefølgen, tomme linjer og siste linjeskift beholdes. Kopier resultatet eller last det ned som en tekstfil i UTF-8. Alt behandles i nettleseren.

## Rydd i cellene og behold kolonnene

Når du kopierer et område fra Excel eller Google Regneark, skiller utklippstavlen vanligvis celler med tabulatorer og rader med linjeskift. La omgjøring av tabulatorer være avslått for å behandle hver celle for seg. To tabulatorer på rad markerer fortsatt en tom kolonne, så du kan lime resultatet tilbake i samme område. Dataene behandles som ren tekst, så sjekk forhåndsvisningen hvis en celle inneholder en tabulator eller et linjeskift.

Vil du gjøre tabellen om til vanlige tekstlinjer, gjør du tabulatorer om til mellomrom og lar flere mellomrom bli til ett. Hvis du bare vil fjerne mellomrom i starten og slutten, slår du av både sammenslåing og erstatning av harde mellomrom. Kontroller innrykk og justering i forhåndsvisningen for kode og data med fast feltbredde.

## Hvorfor står det igjen mellomrom etter TRIMME?

Excel-funksjonen TRIMME (TRIM) behandler vanlige mellomrom (`U+0020`). Nettsider bruker ofte et hardt mellomrom (`U+00A0`) for å holde tall og enhet på samme linje. Verktøyet kan erstatte dette tegnet og smale harde mellomrom (`U+202F`) før det fjerner mellomrom i endene. Slå av valget for å beholde disse reglene for linjedeling.

Andre tegn, som mellomrom i full bredde og tegn uten bredde, beholdes. Bruk [Unicode-kontroll av usynlige tegn](../unicode-invisible-character-checker/) for å finne skjulte tegn eller [Fjern linjeskift](../remove-line-breaks/) for å sette sammen oppdelte setninger.

## Del en rapport med fast bredde i kolonner

En fil med fast bredde lagrer hvert felt på en kjent posisjon. Et navn kan inneholde mellomrom, og en manglende verdi kan oppta en hel kolonne med utfylling. Bruk feltbreddene i postoppsettet for å dele hver linje uten å gjette hvor verdiene slutter.

Lim inn postene eller åpne en UTF-8-fil. Oppgi bredder i tegn, inkludert utfylling. Med `4,12,*` bruker første felt tegn 1 til 4, andre felt 5 til 16 og siste felt alt fra posisjon 17.

## Eksempel med komma i et navn

Etter at mellomrom rundt feltene er fjernet, ser CSV-en slik ut.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Konvertereren setter felt med komma i anførselstegn og dobler innebygde doble anførselstegn. Slå av trimming for å beholde utfylling. Tomme linjer hoppes over. Korte rader beholder tilgjengelig tekst og lar manglende felt stå tomme. Er en post for lang, juster breddene eller legg til en siste jokerkolonne før eksport.

## Kontroller filoppsettet

Breddene teller Unicode-kodepunkter. Et bredt tegn kan oppta to skjermposisjoner, og en kombinert aksent kan bruke et ekstra kodepunkt. Bytebaserte oppsett kan gi andre grenser. For eldre koding bruker du først [tekstkodingskonvertereren](/no/tools/text-encoding-converter/). For tabulatordelte data bruker du [CSV-skilletegnkonvertereren](/no/tools/csv-delimiter-converter/).

Konverteringen skjer lokalt. Regneark kan fjerne innledende nuller eller kjøre formler. Importer identifikatorer og upålitelige felt som tekst. Bruk [CSV-redigereren](/no/tools/csv-editor/) til å kontrollere postene.

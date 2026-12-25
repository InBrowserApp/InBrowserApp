## Slik beholder eller fjerner du linjer som inneholder tekst

Lim inn en logg, en kolonne med ordre-ID-er eller en liste med filstier. Skriv inn teksten og velg **Behold** for å hente ut linjer som passer, eller **Fjern** for å utelate dem. Originalen forblir uendret. Kopier resultatet eller lagre det som en UTF-8-tekstfil.

Søk for eksempel etter `error` i disse tre linjene.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Standardsøket beholder de to siste linjene fordi `error` også finnes i `errors`. Søk etter `ERROR` med **Skill mellom store og små bokstaver** slått på for å beholde bare linjen med tidsavbrudd.

## Søk i starten eller slutten av en linje

Velg **Fjern**, **Begynner med** og `#` for å fjerne kommentarlinjer. Et mellomrom før `#` hindrer treff. Velg **Behold**, **Slutter med** og `.pdf` for å beholde PDF-stier. Punktumet er bokstavelig, og et mellomrom etter filtypen har betydning.

Filteret bevarer rekkefølge, mellomrom og duplikater i de valgte linjene. Tomme linjer telles, men et avsluttende linjeskift legger ikke til en ny linje. For å fjerne duplikater eller sortere resultatet, bruk [Tekstlinjesortering](/no/tools/text-line-sorter/).

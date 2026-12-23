## Lag tekst fra CSV-rader

Lim inn et regnearkområde eller åpne en UTF-8 CSV- eller TSV-fil. Ta med kolonnenavnene i første rad. Skriv meldingen og velg en kolonne for å sette inn plassholderen ved markøren. Hver rad fyller samme mal én gang i opprinnelig rekkefølge.

Start for eksempel med denne tabellen.

```csv
Name,Order
Mina,0042
Alex,0075
```

Med `Hei {{Name}}, bestillingen din {{Order}} er klar.` blir første melding **Hei Mina, bestillingen din 0042 er klar.** Den neste bruker Alex og 0075. Velg en tom linje mellom meldinger eller ett linjeskift for en produktliste. Kopier resultatene eller last ned én TXT-fil.

## Slik fungerer plassholdere

Kolonnenavn skiller mellom store og små bokstaver. Mellomrom rundt navnet fjernes. Mellomrom inne i navnet er tillatt, som i `{{First name}}`. Overskrifter må være unike og uten klammeparenteser eller linjeskift. Tomme celler setter ikke inn noe. Verdier forblir tekst, så innledende nuller bevares og en verdi med en annen plassholder utvides ikke på nytt.

Bruk anførselstegn rundt CSV-celler med komma eller linjeskift. Tomme linjer mellom poster hoppes over. Hvis kolonnene ser feil ut, sjekk skilletegnet eller rett dataene i [CSV-redigereren](/no/tools/csv-editor/).

## Utskriftsfletting som ren tekst

Bruk dette til påminnelser, katalogbeskrivelser eller referanselister. Behandlingen skjer i nettleseren. Verktøyet sender ikke meldinger eller kjører malkode. Kontroller resultatet før deling. For et separat formatert dokument per rad, bruk [Word-malutfylleren](/no/tools/word-template-filler/).

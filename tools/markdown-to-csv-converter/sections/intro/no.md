## Slik konverterer du en Markdown-tabell til CSV

Lim inn den opprinnelige Markdown-teksten fra en README-fil, et notat eller et svar i en chat. Du kan også åpne en `.md`-fil i UTF-8. Hvis det er flere tabeller, velger du riktig tabell ut fra kolonneoverskriftene. Forhåndsvisningen viser opptil 10 rader. Når du kopierer eller laster ned, får du hele den valgte tabellen med overskriftsraden.

Denne tabellen har to kolonner. Kolonet høyrejusterer tallene i antallskolonnen i Markdown.

```markdown
| Vare      | Antall |
| --------- | -----: |
| Te, grønn |      2 |
| Kaffe     |      3 |
```

Raden for justering er utelatt i CSV-filen. Kommaet i det første varenavnet blir stående i feltet mellom anførselstegnene.

```csv
"Vare","Antall"
"Te, grønn","2"
"Kaffe","3"
```

## Hvorfor mangler en tabell eller får jeg ekstra kolonner?

Bruk tabeller i GitHub-format med loddrette streker, en overskriftsrad og en skillerad med like mange kolonner. La det stå en tom linje før og etter tabellen for å skille den fra teksten. Tabeller i kodeblokker regnes som eksempler. Fjern de grave aksentene rundt kodeblokken for å konvertere tabellen. Hvis du har kopiert en tabell slik den vises på en nettside, kan du [konvertere HTML-tabellen til CSV](/no/tools/html-to-csv-converter/).

Skriv `A \| B` for å beholde en loddrett strek i en celle. Sett en omvendt skråstrek foran streken, også i kode i løpende tekst. Verktøyet beholder lenketekster og kode i løpende tekst, fjerner markeringer for utheving og dobler anførselstegn i CSV-feltene.

## Åpne filen i et regneark

Den nedlastede filen har et UTF-8-byterekkefølgemerke (BOM) som hjelper regnearkprogrammer med å lese blant annet æ, ø og å riktig. Verdier som ligner på formler, får en apostrof først. Importer ID-numre som tekst for å beholde innledende nuller. Bruk [CSV-redigereren](/no/tools/csv-editor/) til å endre verdier eller [redigeringsverktøyet for Markdown-tabeller](/no/tools/markdown-table-editor/) til å konvertere motsatt vei.

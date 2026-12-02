## Åpne og spill gjennom et Go-parti fra en SGF-fil

Åpne en `.sgf`-fil eller lim inn ett Go-parti og velg **Last inn SGF**. Bruk navigasjonsknappene til å bla gjennom partiet. Hvis en stilling har flere fortsettelser, kan du velge hvilken variant du vil følge. Steiner i oppsatte stillinger, handikapsteiner, pass og kommentarer fra filen blir bevart.

## Registrer trekk, varianter og kommentarer

Velg et brett på 9×9, 13×13 eller 19×19 for å begynne på et nytt parti. Velg et skjæringspunkt for å plassere en stein i fargen som er i trekket, eller velg **Pass** for å stå over. Gå tilbake til en tidligere stilling og spill et annet trekk for å lage en variant. Bruk **Kommentar til stillingen** for å forklare et trekk eller skrive et notat til undervisning. Velg **Last ned SGF** for å lagre hele varianttreet, eller kopier SGF-teksten til et visningsprogram for Go eller et analyseverktøy.

## Hva er Smart Game Format?

SGF er et tekstformat for partier i brettspill. For Go lagres trekk, oppsatte stillinger, kommentarer og alternative trekkfølger i en trestruktur. I dette eksemplet på et 9×9-brett spiller svart i midten, og hvit har to mulige fortsettelser.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

Verktøyet behandler filene i nettleseren din. Du kan redigere ett Go-parti om gangen på et kvadratisk brett med opptil 25 linjer i hver retning.

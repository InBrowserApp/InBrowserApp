## Slik sammenligner du to Excel- eller CSV-filer etter nøkkel

Åpne den eldre versjonen som opprinnelig fil og den nyere som oppdatert fil. Du kan sammenligne to Excel-arbeidsbøker, to CSV-filer eller én av hver. Hvis en arbeidsbok har flere regneark, velger du arket du vil sammenligne. Legg kolonnenavnene på den første raden med innhold i hvert ark eller hver CSV-fil.

Velg en nøkkelkolonne i hver fil, for eksempel varenummer (SKU), ordrenummer eller kunde-ID. Kolonnene kan ha forskjellige navn. Hver oppføring må ha en unik nøkkelverdi i filen den ligger i. Verktøyet matcher nøklene slik de er skrevet, så `0012` og `12` er ulike. Rekkefølgen på radene påvirker ikke resultatet.

## Se og eksporter forskjellene

En ny oppføring finnes bare i den oppdaterte filen. En fjernet oppføring finnes bare i den opprinnelige filen. For oppføringer med samme nøkkel viser rapporten den opprinnelige og den oppdaterte verdien for hvert felt som har endret seg. Oversikten teller oppføringer, så en oppføring der tre felt er endret, teller bare én gang.

Prøv eksempelprislisten for å se en prisendring, en utgått vare og et nytt produkt. Filtrer forhåndsvisningen etter endringstype, eller last ned hele CSV-rapporten. Åpne rapporten i Excel, Google Regneark eller LibreOffice, og filtrer etter endring, nøkkel eller kolonne.

## Hva sammenlignes?

Feltene matches etter kolonneoverskriftene. Rapporten viser også verdier fra kolonner som bare finnes i én versjon, så lenge verdiene ikke er tomme. Excel-celler sammenlignes med verdiene de viser, inkludert lagrede formelresultater. Bruk samme enheter og tallformater i begge versjonene for å få en konsekvent sammenligning. Filene leses lokalt i nettleseren din.

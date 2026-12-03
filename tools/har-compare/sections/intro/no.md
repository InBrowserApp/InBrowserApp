## Sammenlign nettverkstrafikken før og etter en lansering

Sammenlign to HTTP Archive-eksporter (HAR) for å se hva som endret seg da du lastet inn samme side eller utførte samme handling. Du kan finne ekstra forespørsler etter en produksjonssetting, avdekke et tregere API-kall eller sjekke om en ny ressurs førte til at mer data ble overført. Begge opptakene leses i nettleseren.

## Ta opp to HAR-filer

1. Åpne utviklerverktøyene i nettleseren og gå til **Nettverk**. Tøm listen over forespørsler og last inn siden på nytt eller gjenta handlingen du vil måle.
2. Eksporter nettverksloggen som en HAR-fil. I Chrome velger du **Export HAR (sanitized)**.
3. Gjenta etter endringen med de samme innstillingene for hurtigbuffer og hastighetsbegrensning. Last inn det opprinnelige opptaket under **Før** og det andre under **Etter**.

## Slik leser du sammenligningen

Forespørsler matches etter HTTP-metode og fullstendig URL med eventuell spørringsstreng. Hvis en forespørsel forekommer flere ganger, matches første forekomst i hvert opptak, deretter andre forekomst og så videre. En ressurs med nytt filnavn eller ny spørringsstreng vises som én lagt til og én fjernet forespørsel.

Hver rad viser varighet, overført datamengde for svaret og HTTP-status før og etter. En endring fra 120 ms til 340 ms vises som +220 ms. Velg **Størst økning i varighet** for å se hvilke forespørsler som ble mest forsinket, eller **Størst økning i datamengde** for å finne svarene som vokste mest. Verktøyet bruker den registrerte datamengden hvis den er tilgjengelig. Ellers legges de registrerte størrelsene på svarhodene og svarets innhold sammen. En strek betyr at verdien mangler eller at forespørselen ikke finnes i opptaket.

Forespørsler kan foregå parallelt. Sammenlign opptak av den samme handlingen og ta opp på nytt hvis hurtigbufferen, nettverksforholdene eller bakgrunnstrafikk kan forklare en forskjell.

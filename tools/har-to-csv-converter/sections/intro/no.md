## Åpne en HAR-fil i Excel eller Google Sheets

Åpne nettverkspanelet i nettleserens utviklerverktøy. Last siden på nytt eller gjenta handlingen du vil måle, og eksporter opptaket som en HAR-fil. Bruk eksport uten sensitive data når den er tilgjengelig. Slipp filen her, sjekk forhåndsvisningen og last ned CSV-filen i UTF-8. Velg komma som skilletegn når du importerer til et regneark.

En HAR-fil (HTTP Archive) lagrer nettverksforespørsler som nøstet JSON. Hvert element i `log.entries` blir en CSV-rad i opprinnelig rekkefølge. Gjentatte forespørsler og omdirigeringer holdes atskilt. Grensene er 20 MiB og 20000 forespørsler.

## Finn trege eller store forespørsler

Sorter `duration_ms` i synkende rekkefølge for å finne de tregeste forespørslene. Sammenlign datatrafikken ved å summere de tilgjengelige verdiene i `transfer_bytes` for hver `host`. Hvis en forespørsel for eksempel tok 850 ms og `wait_ms` var 700, gikk mesteparten av tiden med til å vente på at svaret skulle begynne.

- **Tider**. Fasekolonnene bruker millisekunder. TLS-tiden i `ssl_ms` er inkludert i `connect_ms`. Legger du sammen begge, telles den to ganger. Forespørsler kan overlappe, så summen av varighetene kan overvurdere lastetiden.
- **Størrelse**. `body_bytes` måler den registrerte svarkroppen og `content_bytes` den dekodede størrelsen. `transfer_bytes` er tilgjengelig når nettleseren har registrert `_transferSize`. Manglende målinger og negative plassholdere står tomme. Null forblir null.
- **Status**. Status 0 betyr at ingen HTTP-svarstatus ble registrert. Bruk [HAR-nettverksanalysator](../har-analyzer/) til å undersøke en forespørsel i fossefalldiagrammet.

## Hva CSV-filen utelater

Eksporten utelater headere, informasjonskapsler, forespørsels- og svarkropper, URL-legitimasjon, spørringsstrenger og fragmenter. Vert og bane fylles bare ut for gyldige HTTP- og HTTPS-URL-er. Baner kan fortsatt inneholde navn eller konto-ID-er. Kontroller CSV-filen før du deler den. En innledende apostrof beskytter tekst som et regneark kan tolke som en formel.

Bruk [Fjern sensitive data fra HAR-filer](../har-sanitizer/) for å dele et opptak i HAR-format. Bruk [Sammenlign HAR-filer](../har-compare/) for å sammenligne to sidelastinger.

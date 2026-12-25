## Lag QR-koder fra en liste eller et regneark

Lim inn én lenke, ett billettnummer eller ett inventarnummer per linje. Vil du gi filene egne navn, kopierer du to kolonner samtidig fra Excel eller Google Regneark. Skriv filnavnet i den første kolonnen og innholdet som skal leses av ved skanning, i den andre. Utelat overskriftsraden. Tabulatortegnet mellom cellene skiller filnavnet fra verdien.

Hvis den første raden inneholder `Desk 7` og `https://example.org/7`, får den første PNG-filen navnet `001-Desk 7.png`. Når du skanner koden, får du bare nettadressen. Limer du inn én kolonne med verdier, får filene navn som `001.png`. Nummereringen skiller filene fra hverandre selv om du bruker samme navn flere ganger. Verktøyet hopper over tomme linjer og erstatter tegn som kan skape problemer i filnavn.

## Bør jeg velge PNG eller SVG?

PNG-bilder er på 768 × 768 piksler og passer godt i dokumenter og presentasjoner. Velg SVG hvis du vil endre størrelsen på kodene før utskrift uten at kantene blir uskarpe. Behold den hvite margen rundt hver kode. Vil du skrive ut et ark med tekst under kodene, kan du bruke [Lag strekkode- og QR-etiketter i serie](/no/tools/bulk-barcode-label-generator/).

## Sjekk kodene før du deler dem

QR-kodene er statiske. Nettleseren legger teksten direkte inn i QR-koden uten å åpne lenker eller opprette videresendinger. Hvis du vil endre nettadressen i koden, må du lage et nytt bilde. Alle som har bildet, kan lese innholdet.

For å begrense minnebruken kan du behandle opptil 500 rader om gangen. Skriv hver verdi på én linje uten tabulatortegn. Med feilrettingsnivå M er grensen 2 331 byte per kode. Tegn utenfor ASCII kan ta flere byte hver i UTF-8. Kortere verdier gir mindre tette mønstre. Bruk [QR-kodeleseren](/no/tools/qr-code-reader/) til å teste noen av bildene i den størrelsen de skal skrives ut i, før du skriver ut alle.

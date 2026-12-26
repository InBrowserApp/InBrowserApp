## Slik komprimerer du en fil til .gz

Velg en fil eller slipp den i feltet med stiplet kant. Komprimeringen starter automatisk. Sammenlign størrelsene og last ned resultatet. For eksempel blir `access.log` til `access.log.gz`. Originalfilen forblir uendret.

Gzip er tapsfri. Når filen pakkes ut, gjenopprettes hver byte, inkludert linjeslutt og den opprinnelige tekstkodingen. Navnet på den nedlastede filen beholder den opprinnelige filendelsen, men verktøyet lagrer ikke kildefilens navn i gzip-hodet. Åpne en `.gz`-fil med [arkivviseren](/no/tools/archive-viewer/) eller kjør `gunzip access.log.gz` i en terminal.

## Når sparer gzip plass?

Logger, CSV-eksporter, JSON og webfiler inneholder ofte gjentatt tekst. Gzip bruker DEFLATE til å kode gjentatte sekvenser effektivt. Hvis en CSV-fil på 10 MB komprimeres til 2 MB, sparer du 8 MB, eller 80 %. En svært liten fil kan bli større fordi gzip legger til et hode og en avsluttende del. JPEG-bilder, videoer og ZIP-arkiver er allerede komprimert og blir ofte bare litt mindre.

Filene behandles lokalt. Nettleseren trenger plass til det komprimerte resultatet, så svært store filer kan kreve mer ressurser enn enheten har tilgjengelig.

## Gzip, ZIP eller TAR.GZ?

Bruk gzip når en tjeneste ber om én enkelt `.gz`-fil. For å dele flere filer med navn og mapper bruker du [ZIP-oppretteren](/no/tools/zip-creator/). For å lage en `.tar.gz`-fil samler du først filene i et TAR-arkiv og komprimerer deretter `.tar`-filen her. Å gi en ZIP-fil navnet `.gz` konverterer den ikke.

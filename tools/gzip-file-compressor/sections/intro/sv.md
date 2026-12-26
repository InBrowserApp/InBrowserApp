## Så komprimerar du en fil till .gz

Välj en fil eller släpp den i den streckade rutan. Komprimeringen startar automatiskt. Jämför storlekarna och ladda ner resultatet. Till exempel blir `access.log` till `access.log.gz`. Originalfilen förblir oförändrad.

Gzip är förlustfri. När filen packas upp återställs varje byte, inklusive radslut och textens ursprungliga kodning. Den nedladdade filens namn behåller den ursprungliga filändelsen, men verktyget bäddar inte in källfilens namn i gzip-huvudet. Öppna en `.gz`-fil med [arkivvisaren](/sv/tools/archive-viewer/) eller kör `gunzip access.log.gz` i en terminal.

## När sparar gzip utrymme?

Loggar, CSV-exporter, JSON och webbfiler innehåller ofta upprepad text. Gzip använder DEFLATE för att koda upprepade sekvenser effektivt. Om en CSV-fil på 10 MB komprimeras till 2 MB sparar du 8 MB, eller 80 %. En mycket liten fil kan växa eftersom gzip lägger till ett huvud och en avslutande del. JPEG-bilder, videor och ZIP-arkiv är redan komprimerade och blir ofta bara lite mindre.

Filerna bearbetas lokalt. Webbläsaren behöver utrymme för det komprimerade resultatet, så mycket stora filer kan kräva mer resurser än enheten har tillgängliga.

## Gzip, ZIP eller TAR.GZ?

Använd gzip när en tjänst ber om en enda `.gz`-fil. För att dela flera filer med namn och mappar, använd [ZIP-skaparen](/sv/tools/zip-creator/). För en `.tar.gz`-fil samlar du först filerna i ett TAR-arkiv och komprimerar sedan den `.tar`-filen här. Att byta namn på en ZIP-fil till `.gz` konverterar den inte.

## Slå sammen CSV-filer med én overskriftsrad

Velg to eller flere CSV- eller TSV-filer, eller slipp dem sammen. Første rad i hver fil inneholder kolonnenavnene. Forhåndsvisningen viser hvordan dataene plasseres. Bruk pilene til å flytte en fil opp eller ned, og velg **Last ned sammenslått CSV**. Radene i hver fil beholder den opprinnelige rekkefølgen, inkludert duplikater.

## Hva om kolonnene har ulik rekkefølge?

Prøv månedsrapportene. Januar har `Order ID,Item,Units`, og februar har `Item,Order ID,Region`. Den kombinerte filen har fire kolonner i denne rekkefølgen: `Order ID,Item,Units,Region`. Ordrenumrene fra februar havner under `Order ID`, selv om kolonnen er flyttet. Region for januar og antall for februar blir tomme.

Kolonnene vises i rekkefølgen de først forekommer. Mellomrom rundt en overskrift ignoreres, men `SKU` og `sku` er separate kolonner. Gi tomme eller gjentatte overskrifter nye navn i [CSV-redigereren](../csv-editor/) før sammenslåingen. Velg **Ta med kildefilnavnet i hver rad** for å spore en rad tilbake til rapporten. En ny kolonne kalt `source_file` legges til, med et tall som suffiks hvis navnet er opptatt.

## Legge til rader eller matche poster etter ID?

Legg til rader når hver fil inneholder flere poster av samme type, for eksempel bestillinger fra ulike måneder. Hvis én fil inneholder bestillinger og en annen kundeopplysninger, bruk [Koble sammen CSV-filer etter kolonne](../join-csv-files/) for å matche dem etter kunde-ID. Bruk [CSV-deleren](../csv-splitter/) til å dele den kombinerte filen i mindre filer for import.

## Hvilke CSV-formater fungerer?

Bruk UTF-8 eller UTF-16 med byteordremarkering. Verktøyet gjenkjenner vanlige skilletegn som komma, semikolon, tabulator og loddrett strek. Hvis desimalkommaer forstyrrer gjenkjenningen, setter du `sep=;` på en egen linje over overskriftsraden for å bruke semikolon som skilletegn. Linjeskift innenfor anførselstegn beholdes i cellen, og tomme linjer hoppes over. Den nedlastede filen er en kommaseparert UTF-8-fil med byteordremarkering. Verdier som `00123` beholder nullene i CSV-filen. Importer kolonnen som tekst for å beholde synlige nuller i et regneark.

Sammenslåingen skjer i nettleseren. Celleverdier beholdes, også tekst som et regnearkprogram kan kjøre som en formel. Kontroller filer fra ukjente kilder før du åpner resultatet i et regnearkprogram.

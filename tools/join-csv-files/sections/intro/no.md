## Slik kobler du sammen to CSV-filer etter kolonne

Åpne begge CSV-filene, og velg koblingskolonnen i hver fil. Kolonnene kan ha ulike navn, for eksempel `SKU` i en prisliste og `Product code` i et lageruttrekk. Legg kolonneoverskriftene på den første raden med innhold i begge filene. Velg **Koble sammen filene** for å kombinere radene.

Verdiene i koblingskolonnene må være helt like for å gi treff. For eksempel er `0012` og `12` ulike nøkler. Rader med tomme nøkkelverdier får ingen treff. Prøv eksempelet med priser og lager for å se en vare med en tilhørende lageroppføring, en vare uten lageroppføring og en lageroppføring for en vare som mangler i prislisten.

## Se treff og finn rader uten treff

**Med treff** viser de kombinerte radene. **Bare i første fil** og **Bare i andre fil** viser rader som ikke har treff i den andre filen. **Alle rader** viser både rader med treff og rader uten treff. Den nedlastede filen inneholder alle radene i den valgte visningen, selv om forhåndsvisningen bare viser de første radene.

Rapporten samler koblingskolonnene i én nøkkelkolonne og legger til treffstatus. De andre kolonnene fra begge filene beholdes. Like kolonneoverskrifter får ulike navn. Hvis en nøkkel gjentas, får hvert par som matcher, én rad. For eksempel gir én prisrad og to lagerrader med samme varenummer to sammenkoblede rader.

## Bruk CSV-filen i et regneark

Den nedlastede filen bruker UTF-8 og kan importeres i Excel, Google Regneark eller LibreOffice. Importer ID-kolonner som tekst hvis du vil beholde innledende nuller. Begge filene behandles i nettleseren din.

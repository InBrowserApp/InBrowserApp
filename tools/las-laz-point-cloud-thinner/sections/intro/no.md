## Åpne en punktsky i LAS- eller LAZ-format

Åpne en `.las`- eller `.laz`-fil fra en LiDAR-oppmåling, en droneflyging eller en 3D-skanning. LAZ er den komprimerte formen av LAS. Du ser det opprinnelige antallet punkter før du starter uttynningen. Bruk terrengeksemplet til å prøve begge metodene på samme punktsky.

## Velg hvordan du vil redusere antallet punkter

**Behold hvert N-te punkt** velger punkter i den rekkefølgen de er lagret i filen. Verdien 4 beholder det første punktet og deretter hvert fjerde punkt. Bruk denne metoden for å redusere antallet punkter på en forutsigbar måte før analyse eller visualisering.

**Behold ett punkt per voksel** deler rommet inn i et tredimensjonalt rutenett. I hver kube med punkter beholdes det punktet som står først i filen. Større voksler fjerner flere punkter fra områder med høy punkttetthet. Angi størrelsen i filens koordinatenheter. Hvis koordinatene er oppgitt i meter, gir en vokselstørrelse på 1 en kube med sider på én meter.

## Eksporter den uttynnede punktskyen som LAS

Sammenlign antallet beholdte og fjernede punkter, og last ned resultatet som en ukomprimert `.las`-fil. Eksporten beholder de valgte punktenes opprinnelige koordinater, klassifisering, intensitet, tilgjengelige fargeverdier og ekstra egenskaper. Koordinatreferansesystemet fra kildefilen beholdes hvis det finnes. Punktantall og geografisk utstrekning beregnes på nytt. Den eksporterte LAS-filen kan være større enn en komprimert LAZ-kildefil.

## Støttede LAS- og LAZ-filer

Verktøyet støtter LAS 1.0 til 1.4 med punktformatene 0–3 og 6–8. Filer med bølgeformdata trenger en arbeidsflyt som støtter disse punktformatene. Hvis filen bruker kompatibilitetsmodus i LASzip, eksporterer du den først i det opprinnelige LAS-punktformatet. Uttynningen skjer på enheten din. Store punktskyer tar lengre tid. Du kan avbryte og endre innstillingene for punktutvalg når som helst.

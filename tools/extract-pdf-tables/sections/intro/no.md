## Slik henter du ut en tabell fra en PDF

Åpne en faktura, kontoutskrift eller rapport i PDF-format. Gå til siden med tabellen og dra en ramme rundt kolonneoverskriftene og radene. Velg **Bruk hele siden** hvis siden bare inneholder tabellen.

Under **Forhåndsvisning av tabellen** ser du hvordan dataene vil se ut i et regneark. Hvis to kolonner havner sammen eller en verdi står i feil kolonne, velger du **Juster kolonneskiller** og flytter skillet til mellomrommet mellom kolonnene. Velg **Last ned Excel** for å få en redigerbar XLSX-arbeidsbok, eller **Last ned CSV** for en UTF-8-fil du kan importere i et annet program.

## Kombiner en tabell over flere PDF-sider

Hvis en kontoutskrift eller rapport gjentar samme tabelloppsett, åpner du første side av tabellen. Marker overskriften og radene, men hold sidetall og bunntekst utenfor rammen. Kontroller kolonneskillene, velg **Kombiner sider**, angi **Siste side** og velg **Forhåndsvis kombinert tabell**. Verktøyet bruker samme område og skiller på hver påfølgende side.

Hvis side 2 til 5 for eksempel alle begynner med `Dato`, `Beskrivelse` og `Beløp`, beholder resultatet én overskrift og hopper over tre gjentatte rader. **Hopp over samsvarende første rader** påvirker bare første rad på hver senere side når alle cellene samsvarer. Slå det av for en tabell uten overskrift. Dupliserte transaksjoner andre steder blir værende i tabellen.

Kontroller sideovergangene i forhåndsvisningen. Kopiering og nedlasting inkluderer hele den kombinerte tabellen uten sidemerking. Hvis kolonnene forskyves, overskriften går over flere rader eller en post fortsetter på neste side, kontroller disse radene manuelt. Du kan eksportere ulike oppsett separat. En side uten markerbar tekst i det valgte området stopper operasjonen og viser sidetallet.

## Hvilke PDF-filer fungerer best?

Verktøyet leser tekst som kan merkes i området du velger, og ordner den i rader og kolonner. Tabeller med tydelige rutenett eller tekst som er jevnt justert, fungerer best. Hvis PDF-filen er skannet, bruker du PDF-OCR først for å gjøre teksten mulig å merke. Kontroller summer og identifikatorer i forhåndsvisningen før du bruker dem i et regneark.

Du kan velge en annen tabell og eksportere den separat uten å åpne PDF-filen på nytt. PDF-filen og dataene fra tabellen behandles i nettleseren.

I Excel-filen lagres identifikatorer med innledende nuller som tekst. CSV-eksporten setter en apostrof foran tekst som ligner på en formel, slik at regnearkprogrammer kan lese den som data.

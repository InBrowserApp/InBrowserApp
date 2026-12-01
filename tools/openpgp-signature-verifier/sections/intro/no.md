## Slik kontrollerer du en fils PGP- eller GPG-signatur

Velg den nedlastede filen og deretter dens **Separat signatur**. Signaturfiler slutter ofte på `.asc`, `.sig` eller `.gpg`. Under **Offentlig nøkkel** velger du utgiverens offentlige nøkkelfil eller limer inn ASCII-armert tekst. Velg **Kontroller signatur**. Nettleseren behandler alle tre inndata lokalt.

## Finn signaturen som hører til filen

En separat signatur er en egen OpenPGP-fil, for eksempel `release.tar.gz.asc` ved siden av `release.tar.gz`. Velg samme utgave og plattform for begge filene. Den tilsvarende GnuPG-kommandoen er `gpg --verify release.tar.gz.asc release.tar.gz`. Signaturer i tekstmodus normaliserer linjeslutt under kontrollen. Bruk den opprinnelige nedlastingen slik den ble levert.

## Kontroller signatøren og den offentlige nøkkelens fingeravtrykk

En gyldig signatur samsvarer med filen og en oppgitt offentlig nøkkel. Sammenlign den offentlige nøkkelens fingeravtrykk med ett som er publisert gjennom en pålitelig kilde. Hvis ingen offentlig nøkkel samsvarer, skaff nøkkelen som ble brukt til å signere utgaven. Hvis kontrollen mislykkes med forventet nøkkel, sjekk at nedlastingen og den separate signaturen hører sammen.

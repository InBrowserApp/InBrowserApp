## Slik kontrollerer du digitale signaturer i en PDF

Velg en PDF du har mottatt, for eksempel en kontrakt, faktura eller rapport. Kontrollen starter automatisk og viser et resultat for hver innebygde digitale signatur eller hvert dokumenttidsstempel. PDF-filen blir i nettleseren. Velg **Prøv en signert PDF** for å se hvordan en sertifikatbasert signatur vises i resultatene.

## Forstå resultatet av integritetskontrollen

**Signert innhold uendret** betyr at den kryptografiske signaturen samsvarer med den gjeldende PDF-filen. Ved **Endringer etter signering** samsvarer signaturen med en tidligere signert versjon, og filen inneholder data som er lagt til senere. En ny underskriver, en endring i et skjema eller ekstra valideringsinformasjon kan opprette en senere versjon. Gå gjennom resultatet for hver signatur i et dokument som er signert flere ganger.

Ved **Signaturen samsvarer ikke** har de signerte bytene eller signaturdataene ikke bestått integritetskontrollen. Et eget resultat viser om en signatur ikke støttes, eller om verifiseringsdata mangler. Ved **Fant ingen digitale signaturer** kan PDF-filen fortsatt inneholde et synlig bilde av en signatur eller et tomt signaturfelt.

## Se signeringssertifikatet og fingeravtrykket

Åpne **Signaturdetaljer** for å se sertifikatinnehaveren, utstederen, gyldighetsdatoene og SHA-256-fingeravtrykket når opplysningene finnes. Sertifikatet ligger i den signerte filen. Sammenlign det med et sertifikat fra en kilde du stoler på, og følg sertifikatkontrollene i organisasjonen din for å finne ut hvem det tilhører og om det er tilbakekalt. Signeringstiden i PDF-filen kan komme fra underskriverens klokke.

## Hvilke PDF-signaturformater kan jeg kontrollere?

Verktøyet kontrollerer frittstående CMS- eller PKCS#7-signaturer, PAdES-signaturer med `ETSI.CAdES.detached` og dokumenttidsstempler etter RFC 3161. Et dokumenttidsstempel knytter en PDF-versjon til et tidspunkt som er registrert av en tidsstempeltjeneste. Tillit til sertifikatet og eventuell tilbakekalling må kontrolleres separat.

## Slik kontrollerer du en fils kontrollsum

Velg installasjonsfilen, ISO-avbildningen, arkivet eller sikkerhetskopien du vil kontrollere. Kopier kontrollsummen fra utgiverens utgivelsesside eller kontrollsumfil, lim den inn under **Publisert kontrollsum** og velg **Kontroller kontrollsum**. Verktøyet oppdager algoritmen og sammenligner kontrollsummen med filens byte. Filen leses på enheten din uten å lastes opp.

## Hvilke formater kan jeg lime inn?

Verktøyet godtar heksadesimale MD5-, SHA-1-, SHA-256-, SHA-384- og SHA-512-verdier med store eller små bokstaver. Du kan også lime inn en linje som `SHA256 (release.zip) = …` eller hashverdien og filnavnet fra `sha256sum`. For en liste som `SHA256SUMS` finner verktøyet oppføringen for det valgte filnavnet. Hvis du har endret navnet på nedlastingen, lim inn den opprinnelige linjen alene.

## Hva betyr det at kontrollsummene samsvarer?

Det bekrefter at filen gir samme hashverdi som referansen du oppga. Hent referansen fra utgiveren for nedlastinger, og foretrekk SHA-256 eller sterkere når det er tilgjengelig. MD5 og SHA-1 er nyttige for å sammenligne eldre filer med eksisterende verdier. Hvis utgiveren signerer kontrollsummene, kontroller signaturen for å fastslå hvor referansen kommer fra. [Ubuntus veiledning for nedlastingskontroll](https://ubuntu.com/tutorials/how-to-verify-ubuntu) viser hvordan kontrollene virker sammen.

## Hvorfor samsvarer ikke kontrollsummene?

Kontroller at referansen gjelder samme versjon, operativsystem og arkitektur. Sammenlign filen slik den ble lastet ned, før du pakker den ut eller endrer den. Hvis referansen er riktig, last ned filen på nytt fra utgiveren og gjenta kontrollen. Ved fortsatt avvik er de nedlastede bytene fremdeles forskjellige fra referansen.

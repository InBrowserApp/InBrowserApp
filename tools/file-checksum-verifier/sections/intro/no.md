## Slik kontrollerer du en fils kontrollsum

Velg installasjonsfilen, ISO-avbildningen, arkivet eller sikkerhetskopien du vil kontrollere. Kopier kontrollsummen fra utgiverens utgivelsesside eller kontrollsumfil, lim den inn under **Publisert kontrollsum** og velg **Kontroller kontrollsum**. Verktøyet oppdager algoritmen og sammenligner kontrollsummen med filens byte. Filen leses på enheten din uten å lastes opp.

## Hvilke formater kan jeg lime inn?

Verktøyet godtar heksadesimale MD5-, SHA-1-, SHA-256-, SHA-384- og SHA-512-verdier med store eller små bokstaver. Du kan også lime inn en linje som `SHA256 (release.zip) = …` eller hashverdien og filnavnet fra `sha256sum`. For en liste som `SHA256SUMS` finner verktøyet oppføringen for det valgte filnavnet. Hvis du har endret navnet på nedlastingen, lim inn den opprinnelige linjen alene.

## Kontroller en mappe mot SHA256SUMS

Velg **Flere filer** og mappen med nedlastingene dine. Åpne utgiverens kontrollsumfil i UTF-8 eller lim inn listen, og velg **Kontroller filer**. Du kan også velge enkeltfiler hvis listen bare inneholder filnavn. Behandlingen skjer i nettleseren.

Hvis listen for eksempel inneholder `images/disk.iso` og `docs/guide.pdf`, velger du mappen som inneholder både `images` og `docs`. Stier skiller mellom store og små bokstaver og bruker skråstrek. En innledende `./` er valgfri. Filer med samme navn i ulike mapper kontrolleres separat. Tomme linjer og kommentarer som starter med `#`, ignoreres.

Rapporten viser ett resultat per sti og algoritme. En manglende oppføring betyr at ingen valgt fil samsvarte med stien. En uleselig fil kunne ikke kontrolleres. Filer utenfor listen telles og hoppes over, inkludert selve kontrollsumfilen hvis du valgte den. Bruk **Vis bare problemer** for å se avvik eller **Last ned CSV-rapport** for alle oppførte kontrollsummer og beregnede verdier.

## Hva betyr det at kontrollsummene samsvarer?

Det bekrefter at filen gir samme hashverdi som referansen du oppga. Hent referansen fra utgiveren for nedlastinger, og foretrekk SHA-256 eller sterkere når det er tilgjengelig. MD5 og SHA-1 er nyttige for å sammenligne eldre filer med eksisterende verdier. Hvis utgiveren signerer kontrollsummene, kontroller signaturen for å fastslå hvor referansen kommer fra. [Ubuntus veiledning for nedlastingskontroll](https://ubuntu.com/tutorials/how-to-verify-ubuntu) viser hvordan kontrollene virker sammen.

## Hvorfor samsvarer ikke kontrollsummene?

Kontroller at referansen gjelder samme versjon, operativsystem og arkitektur. Sammenlign filen slik den ble lastet ned, før du pakker den ut eller endrer den. Hvis referansen er riktig, last ned filen på nytt fra utgiveren og gjenta kontrollen. Ved fortsatt avvik er de nedlastede bytene fremdeles forskjellige fra referansen.

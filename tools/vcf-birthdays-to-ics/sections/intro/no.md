## Lag en fødselsdagskalender fra kontaktene dine

Eksporter adresseboken som en **vCard-fil (.vcf)**. Åpne filen her og se gjennom fødselsdagene i datorekkefølge. Fjern avmerkingen for dem du vil utelate, og last ned ICS-filen. Hver kontakt du velger, får en årlig heldagshendelse som lar deg stå som ledig i kalenderen.

Hvis Alex for eksempel har fødselsdag 5. mars, vises hendelsen 5. mars hvert år. Kalenderen bruker bare visningsnavnet og dagen og måneden for fødselsdagen. Fødselsår, alder, telefonnumre, e-postadresser og notater utelates.

## Hvilke fødselsdager gjenkjennes?

Verktøyet leser det første **BDAY**-feltet for hver kontakt. Det støtter datoer som `1990-03-05` og `19900305` og datoer uten årstall som `--0305` eller `--03-05`. Hvis visningsnavnet mangler, brukes fornavn og etternavn. Kontakter uten navn eller gyldig fødselsdato hoppes over. Duplikater beholdes som separate kontaktkort.

Serien starter i inneværende kalenderår. For 29. februar starter serien i år hvis det er skuddår, ellers i neste skuddår. Hendelsen gjentas bare i skuddår og flyttes aldri til 28. februar eller 1. mars.

## Importer fødselsdagene til kalenderen din

Importer filen du lastet ned, til Google Kalender, Apple Kalender eller Outlook. Med en egen fødselsdagskalender er det enklere å bytte ut listen senere. Hvis du importerer filen to ganger, kan du få duplikater. Kalenderinnstillingene avgjør om du får varsler.

Filen viser kontaktene slik de var da du opprettet kalenderen. Senere endringer i kontaktene oppdaterer ikke kalenderen. Du kan sjekke filen i [viseren for ICS-kalenderfiler](../ics-calendar-viewer/) eller [slå sammen VCF-filer](../vcf-merger/) før konverteringen.

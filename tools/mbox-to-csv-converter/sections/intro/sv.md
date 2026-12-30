## Exportera en brevlåda till ett kalkylblad

Välj en MBOX-fil för att skapa ett sökbart register över din e-post. Förhandsgranskningen visar upp till tio meddelanden. Hämta CSV-filen för att filtrera hela brevlådan efter avsändare eller hitta svar med ett visst ämne. Varje meddelande får en egen rad i filens ordning, även inom samma konversation.

- **Gmail** Packa upp arkivet från Google Takeout och välj en `.mbox`-fil i mappen Mail.
- **Thunderbird** För en MBOX-mapp väljer du filen som exempelvis heter `Inbox`. Den tillhörande filen `Inbox.msf` är bara ett index.
- **Apple Mail** Öppna den exporterade `.mbox`-mappen och välj filen som heter `mbox`.

## Vad innehåller CSV-filen?

De fem kolumnnamnen är desamma på alla språk. `Date` behåller datumtext och tidszon från meddelandehuvudet. `From` och `To` innehåller namn och adresser. `Subject` innehåller det avkodade ämnet och `Message-ID` hjälper dig att hitta kopior av samma meddelande. Saknade värden lämnas tomma. Två mottagare visas i samma cell.

Importera filen som UTF-8 med kommatecken som avgränsare. Välj textformat för att behålla datumens skrivsätt. En inledande apostrof skyddar text som kan tolkas som en formel. CSV-filen kan fortfarande röja privata adresser och ämnen.

Jämför antalet med de enskilda meddelandena i e-postprogrammet. Skadade avgränsningsrader kan göra att meddelanden saknas. Verktyget läser upp till 64 KiB rubrikfält per meddelande.

Meddelandetext och bilagor utelämnas. Läs hela meddelandet i [MBOX-visaren](../mbox-viewer/). För enskilda EML-, EMLX- eller MSG-filer använder du [konverteraren för e-post till CSV](../email-to-csv-converter/).

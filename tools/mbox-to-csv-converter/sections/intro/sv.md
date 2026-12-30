## Exportera en brevlåda till ett kalkylark

Välj en MBOX-fil för ett sökbart index över din e-post. Förhandsvisningen visar upp till tio meddelanden. Ladda ner CSV-filen för att filtrera hela brevlådan efter avsändare eller hitta svar med ett visst ämne. Varje meddelande får en egen rad i filordning, även inom samma konversation.

- **Gmail:** Packa upp Google Takeout-arkivet och välj en `.mbox`-fil i mappen Mail.
- **Thunderbird:** För en MBOX-mapp, välj filen som exempelvis heter `Inbox`. Motsvarande `Inbox.msf` är bara ett index.
- **Apple Mail:** Öppna den exporterade `.mbox`-mappen och välj filen `mbox`.

## Vad CSV-filen innehåller

De fem kolumnnamnen är desamma på alla språk. `Date` behåller huvudtexten och dess tidszon. `From` och `To` innehåller namn och adresser. `Subject` innehåller avkodat ämne och `Message-ID` kan identifiera kopior. Saknade värden är tomma. Två mottagare hamnar exempelvis i samma cell.

Importera filen som UTF-8 med komma som avgränsare. Välj textkolumner för att bevara datumen som de skrevs. En apostrof skyddar text som kan tolkas som en kalkylbladsformel. CSV-filen kan fortfarande avslöja privata adresser och ämnen.

Meddelandetext och bilagor utelämnas. Använd [MBOX Viewer](../mbox-viewer/) för att läsa hela mejlet. För separata EML-, EMLX- eller MSG-filer, använd [Email to CSV Converter](../email-to-csv-converter/).

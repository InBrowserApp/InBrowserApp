## Een mailbox naar een spreadsheet exporteren

Kies één MBOX-bestand voor een doorzoekbare index van je mail. Het voorbeeld toont maximaal tien berichten. Download de CSV om de hele mailbox op afzender te filteren of antwoorden met een bepaald onderwerp te vinden. Elk bericht krijgt een eigen rij in bestandsvolgorde, ook binnen hetzelfde gesprek.

- **Gmail:** Pak het Google Takeout-archief uit en kies een `.mbox`-bestand in de map Mail.
- **Thunderbird:** Kies voor een MBOX-map het bestand met bijvoorbeeld de naam `Inbox`. Het bijbehorende `Inbox.msf` is alleen een index.
- **Apple Mail:** Open de geëxporteerde `.mbox`-map en kies het bestand `mbox`.

## Wat de CSV bevat

De vijf kolomnamen blijven in alle talen gelijk. `Date` behoudt de headertekst en tijdzone. `From` en `To` bevatten namen en adressen. `Subject` bevat het gedecodeerde onderwerp en `Message-ID` helpt kopieën herkennen. Ontbrekende waarden blijven leeg. Bij twee ontvangers staan bijvoorbeeld beiden in één cel.

Importeer het bestand als UTF-8 met een komma als scheidingsteken. Kies tekstkolommen om datums te behouden zoals geschreven. Een apostrof beschermt tekst die als spreadsheetformule kan worden gelezen. De CSV kan nog steeds privéadressen en onderwerpen onthullen.

Berichtteksten en bijlagen ontbreken. Gebruik de [MBOX Viewer](../mbox-viewer/) om de volledige e-mail te lezen. Gebruik voor afzonderlijke EML-, EMLX- of MSG-bestanden de [Email to CSV Converter](../email-to-csv-converter/).

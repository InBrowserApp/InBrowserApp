## Een postvak naar een spreadsheet exporteren

Kies één MBOX-bestand voor een doorzoekbare index van je e-mail. Het voorbeeld toont maximaal tien berichten. Download de CSV om je hele postvak op afzender te filteren of antwoorden met een bepaald onderwerp te vinden. Elk bericht krijgt een eigen rij in bestandsvolgorde, ook binnen hetzelfde gesprek.

- **Gmail** Pak het archief van Google Takeout uit en kies een `.mbox`-bestand in de map Mail.
- **Thunderbird** Kies voor een MBOX-map het bestand met een naam als `Inbox`. Het bijbehorende bestand `Inbox.msf` is alleen een index.
- **Apple Mail** Open de geëxporteerde `.mbox`-map en kies het bestand met de naam `mbox`.

## Wat staat er in de CSV?

De vijf kolomnamen blijven in elke taal gelijk. `Date` behoudt de datumtekst en tijdzone uit de berichtkop. `From` en `To` bevatten namen en adressen. `Subject` bevat het gedecodeerde onderwerp en `Message-ID` helpt kopieën van hetzelfde bericht te herkennen. Ontbrekende waarden blijven leeg. Twee ontvangers staan samen in één cel.

Importeer als UTF-8 met een komma als scheidingsteken. Kies tekstkolommen om de datums ongewijzigd te laten. Een apostrof vooraan beschermt tekst die als formule kan worden gelezen. De CSV kan nog steeds privégegevens in adressen en onderwerpen bevatten.

Vergelijk het aantal met de losse berichten in je mailprogramma. Door beschadigde scheidingsregels kunnen berichten ontbreken. Per bericht wordt maximaal 64 KiB aan berichtkoppen gelezen.

De berichttekst en bijlagen worden weggelaten. Lees volledige berichten in de [MBOX-viewer](../mbox-viewer/). Gebruik voor losse EML-, EMLX- of MSG-bestanden de [converter van e-mail naar CSV](../email-to-csv-converter/).

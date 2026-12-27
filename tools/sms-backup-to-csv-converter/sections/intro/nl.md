## Android-berichten exporteren naar een spreadsheet

Kies de **berichten-XML** die is gemaakt door SMS Backup & Restore van SyncTech. Pak bij een gezipte back-up eerst de XML uit. Oproeplijsten, telefoondatabases en screenshots gebruiken andere formaten. Deze tool leest een lokaal UTF-8-XML-bestand van maximaal 64 MiB en 100.000 berichten.

Controleer de voorvertoning en download de CSV. Importeer die als UTF-8 met een komma als scheidingsteken. Stel kolommen voor telefoonnummers en tijdstempels in als **tekst** om voorloopnullen, plustekens en lange getallen te behouden. Je kunt het bestand ook openen in de [CSV-editor](/nl/tools/csv-editor/).

## Wat bevat elke rij?

De converter volgt de [XML-velddefinities van SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Elke sms of mms wordt één rij in bestandsvolgorde. Herhaalde berichten blijven behouden.

- `date_ms` is de oorspronkelijke tijdstempel in milliseconden. Zo wordt `1704067200000` in `date_utc` omgezet naar `2024-01-01T00:00:00.000Z`.
- `kind` onderscheidt sms van mms. `box` gebruikt de Android-postvakcode: 1 voor ontvangen, 2 voor verzonden en 3 voor concepten. `read` gebruikt 1 voor gelezen en 0 voor ongelezen.
- `address` en `contact_name` komen uit de back-up. Namen kunnen ontbreken. Gebruik bij groeps-mms de afzonderlijke kolommen voor afzender en ontvangers. Contactnamen hoeven qua positie niet met adressen overeen te komen.

## Waarom kan een mms geen tekst bevatten?

De converter voegt plattetekstdelen samen met regeleinden. Een mms met alleen een foto krijgt toch een rij met lege berichtinhoud. Media- en presentatiegegevens zijn uitgesloten. Maak voor grote back-ups een kleinere back-up zonder media of selecteer minder gesprekken.

De verwerking blijft in deze browser. Cellen die als spreadsheetformules kunnen worden opgevat krijgen een beschermende apostrof vooraan. Bewaar de oorspronkelijke XML voor herstel en bescherm de gedownloade CSV zoals de oorspronkelijke berichten.

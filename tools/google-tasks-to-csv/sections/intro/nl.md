## Google Tasks exporteren naar Excel of Google Spreadsheets

Deselecteer alle producten in [Google Takeout](https://takeout.google.com/), selecteer Google Tasks en maak een export. Download het archief en pak het uit. Open hier `Tasks.json` uit de map Tasks. Controleer het voorbeeld en download het CSV-bestand. De omzetting gebeurt in je browser zonder toegang tot je Google-account.

## Hoe lijsten en subtaken in de tabel komen

Elke taak krijgt een eigen rij in de volgorde van het bestand. Is ‘Zaal reserveren’ bijvoorbeeld een subtaak van ‘Workshop plannen’, dan zie je beide in de spreadsheet. Bij de subtaak staat ‘Workshop plannen’ in de kolom `Parent task`. De hoofdtaak wordt via de ID binnen dezelfde lijst opgezocht. Als de hoofdtaak ontbreekt of de ID niet uniek is, blijft de titel van de hoofdtaak leeg. De ID wordt wel geëxporteerd.

Het CSV-bestand heeft Engelse kolomkoppen en behoudt statuscodes zoals `needsAction` en `completed`. Voltooide taken staan er ook in, net als verwijderde en verborgen taken die nog in de export staan. Filter op de kolommen `Deleted` en `Hidden` om die laatste twee groepen uit te sluiten. Taken zonder titel, notities én ID worden overgeslagen.

## Deadline en geplande starttijd

Een deadline kan verschillen van het geplande begin. De CSV houdt `Due` en `Scheduled start` apart. De starttijd die als actueel is gemarkeerd, krijgt voorrang. Anders wordt de eerste beschikbare starttijd gebruikt. Datums behouden hun oorspronkelijke tijdzone. Het bestand is een momentopname en maakt terugkerende herinneringen niet opnieuw aan.

Importeer de CSV als UTF-8 en stel de kolommen met ID’s en datums in als tekst om automatische wijzigingen te voorkomen. Mogelijke formules krijgen een apostrof aan het begin. Controleer privénotities in de [CSV-editor](/nl/tools/csv-editor/) voordat je het bestand deelt of [zet de CSV om naar XLSX](/nl/tools/csv-to-xlsx-converter/) voor een Excel-werkmap.

## Een bibliotheek of afspeellijst exporteren als XML

Kies in Muziek op de Mac **Archief → Bibliotheek → Exporteer bibliotheek**. Voor één afspeellijst selecteer je de lijst, kies je **Archief → Bibliotheek → Exporteer afspeellijst** en selecteer je XML als structuur. Je kunt ook een oudere reservekopie met de naam iTunes Music Library.xml openen. Een .itl-database van iTunes of een .musiclibrary-pakket moet je eerst als XML exporteren.

Kies het XML-bestand, bekijk de nummers in het voorbeeld en download de CSV. Je hoeft niet in te loggen en hebt de audiobestanden niet nodig. Gebruik voor een M3U- of M3U8-afspeellijst de [M3U-naar-CSV-converter](../m3u-to-csv-converter/).

## Waarom kan het aantal rijen verschillen?

Bij ‘Alle nummers in het XML-bestand’ krijgt elk item in de verzameling Tracks een rij in de volgorde van het XML-bestand. Kies je een afspeellijst, dan volgt de uitvoer de volgorde van de nummer-ID’s in die lijst. De ID’s 42, 7 en 42 leveren bijvoorbeeld drie rijen op, hoewel het om twee verschillende nummers gaat. Verwijzingen naar ontbrekende nummers worden geteld en overgeslagen. Bij slimme afspeellijsten gebruikt de converter de items uit de export zonder de regels opnieuw toe te passen.

## De CSV openen in Excel

Sorteer op het aantal keer dat een nummer is afgespeeld om veelbeluisterde nummers te vinden. Sorteer op de datum van toevoeging voor recente aanwinsten. Een leeg veld betekent dat de waarde ontbrak in de export. Een beoordeling van 80 op de schaal van 0–100 komt overeen met vier van de vijf sterren. De speelduur staat in milliseconden, dus 180000 betekent drie minuten.

Importeer de CSV als UTF-8 met komma’s als scheidingsteken en behandel ID’s als tekst. Cellen die op formules lijken, krijgen ter bescherming een apostrof vooraan. Lokale bestandspaden blijven buiten de CSV, maar je luistergeschiedenis kan persoonlijke informatie bevatten. Controleer het bestand voordat je het deelt of [zet de CSV om naar een Excel-werkmap](../csv-to-xlsx-converter/).

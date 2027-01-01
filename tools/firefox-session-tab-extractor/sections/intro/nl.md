## De reservekopie van je Firefox-sessie vinden

Start Firefox zonder je tabbladen, probeer dan eerst **Geschiedenis → Vorige sessie herstellen**. Als je een reservekopie hebt en je huidige vensters wilt behouden, kun je de opgeslagen adressen als bladwijzers uit de kopie halen. De tool leest het bestand dat je kiest en laat je Firefox-profiel ongemoeid.

Typ op je computer `about:support` in Firefox en open de profielmap. Zoek in `sessionstore-backups` naar bestanden zoals `recovery.jsonlz4`, `recovery.baklz4` en `previous.jsonlz4`. Als Firefox is afgesloten, staat er mogelijk ook een bestand `sessionstore.jsonlz4` in de profielmap. Kopieer de bestanden naar een veilige plek voordat je Firefox opnieuw start. Nieuwere sessies kunnen reservekopieën overschrijven.

## Welke tabbladen vind je terug?

Kies één kopie of een ongecomprimeerde Firefox-sessie in JSON-formaat. Het voorbeeld toont maximaal 20 tabbladen. Elk opgeslagen venster krijgt een genummerde map zoals `Firefox 1`. Bezocht je in één tabblad A, B en C en ging je terug naar B, dan zie je alleen B. Twee tabbladen met B leveren twee bladwijzers op.

De export bewaart HTTP- en HTTPS-links in de volgorde van de tabbladen. Interne pagina’s, lokale bestanden en URL’s met ingesloten aanmeldgegevens worden overgeslagen. Gesloten tabbladen, gesloten vensters, privévensters en de overige geschiedenis van elk tabblad blijven buiten de export. Het HTML-bestand kan geen aanmeldingen, formulieren of tabbladgroepen herstellen.

## De teruggevonden pagina’s openen

Download `bookmarks.html`. Ga in Firefox naar **Bladwijzers beheren → Importeren en reservekopie maken → Bladwijzers importeren vanuit HTML**. Bij het importeren worden bladwijzers toegevoegd. Importeer je het bestand twee keer, dan krijg je dubbele bladwijzers. Houd de reservekopie en het HTML-bestand privé, want paginatitels en URL’s kunnen persoonlijke gegevens bevatten.

Een bestand uit `bookmarkbackups` bevat opgeslagen bladwijzers in plaats van open tabbladen. Gebruik daarvoor de [converter voor Firefox-bladwijzers](/nl/tools/firefox-bookmarks-to-html-converter/). Wil je de teruggevonden links in een spreadsheet zetten, zet dan het gedownloade HTML-bestand om met [Bladwijzers naar CSV](/nl/tools/bookmarks-to-csv-converter/).

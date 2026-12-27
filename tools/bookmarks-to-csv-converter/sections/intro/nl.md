## Browserbladwijzers exporteren naar een spreadsheet

Open Bladwijzerbeheer in Chrome en kies **Bladwijzers exporteren** in het menu. Open Favorieten in Edge en kies **Favorieten exporteren**. Open de bladwijzerbibliotheek in Firefox en gebruik **Importeren en reservekopie maken** om bladwijzers naar HTML te exporteren. Kies HTML in plaats van een Firefox-JSON-reservekopie.

Zet het UTF-8-HTML-bestand hier neer, controleer de voorvertoning en download de CSV. Open die in Excel, Numbers of Google Spreadsheets om op map te sorteren of herhaalde URL’s te vinden. De converter leest het bestand lokaal zonder opgeslagen pagina’s te bezoeken of pictogrammen te laden. De CSV kan privélinks bevatten; controleer die voordat je hem deelt.

## Wat bevat de CSV?

Elke webbladwijzer krijgt één rij in de oorspronkelijke volgorde. De kolomkoppen zijn `URL`, `Title`, `Folder` en `AddedUTC`. Een bladwijzer in de map Standaarden binnen Werk heeft bijvoorbeeld het pad `Werk/Standaarden`. Links op het hoogste niveau hebben een lege map. Herhaalde adressen blijven behouden, ook als de titels gelijk zijn.

In mapnamen wordt `/` vervangen door `~1` en `~` door `~0`. De bladwijzergenerator herstelt deze tekens met behulp van de extra kolom `FolderEncoding`.

De converter leest `ADD_DATE` als Unix-seconden en schrijft indien beschikbaar een UTC-tijdstempel. Ontbrekende datums blijven leeg. Titels en paden die spreadsheetformules kunnen beginnen krijgen een apostrof vooraan.

## Welke items worden overgeslagen?

De converter accepteert HTTP- en HTTPS-links zonder ingesloten inloggegevens. Bookmarklets, lokale bestanden en browserinstellingenpagina’s worden overgeslagen. Lege mappen en scheidingstekens leveren geen rijen op. De bestandslimiet is 20 MiB. Grote exports met lange herhaalde paden kunnen ook de uitvoerlimiet overschrijden.

Gebruik de [bladwijzer-HTML-generator](/nl/tools/bookmarks-html-generator/) om na het bewerken van je spreadsheet een importbestand te maken. Gebruik de [HTML-linkextractor](/nl/tools/html-link-extractor/) om links van een gewone webpagina te verzamelen.

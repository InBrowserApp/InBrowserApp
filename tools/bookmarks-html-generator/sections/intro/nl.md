## Maak browserbladwijzers van een URL-lijst

Plak één volledig webadres per regel of open een UTF-8-bestand in TXT-, CSV- of TSV-formaat. Bij een eenvoudige lijst wordt elke URL de titel van de bladwijzer. Om links namen te geven en in mappen te ordenen, kopieer je een tabel uit Excel of Google Sheets inclusief de kopregel.

### Zet CSV om naar bladwijzers met mappen

Gebruik de kolomnamen `URL`, `Title` en `Folder` in willekeurige volgorde. Alleen `URL` is verplicht. Scheid kolommen met komma’s, puntkomma’s of tabs. Zet in een kommagescheiden bestand dubbele aanhalingstekens om een titel die een komma bevat.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Dit maakt een map Work met News en een submap Reading met de gids. Gebruik `/` tussen mapnamen, tot maximaal 20 niveaus. Laat de map leeg voor een bladwijzer op het hoogste niveau. Gelijke paden delen een map. Herhaalde URL’s blijven behouden zodat dezelfde bron in verschillende mappen kan staan.

### Importeer het gedownloade HTML-bestand

Controleer overgeslagen records voordat je `bookmarks.html` downloadt. Alleen volledige HTTP- en HTTPS-URL’s zonder ingebedde inloggegevens worden geaccepteerd. Het voorbeeld toont maximaal 50 bladwijzers. De download bevat alle geaccepteerde bladwijzers in Netscape Bookmarks HTML-formaat.

Open op een computer in Chrome of Edge de bladwijzer- of favorietenbeheerder en kies importeren uit een HTML-bestand. Open in Firefox ‘Bladwijzers beheren’, daarna ‘Importeren en reservekopie maken’ en ‘Bladwijzers importeren uit HTML’. Opnieuw importeren kan duplicaten opleveren.

Om adressen uit notities te verzamelen, [extraheer URL’s uit tekst](/nl/tools/url-extractor/). Open de [CSV-editor](/nl/tools/csv-editor/) om een spreadsheet voor het importeren te controleren.

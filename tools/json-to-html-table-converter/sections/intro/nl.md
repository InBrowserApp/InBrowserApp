## Een JSON-array omzetten naar een HTML-tabel

Plak een array met objecten of open een UTF-8-JSON-bestand. Elk object wordt een rij en elk veld een kolomkop. Als een API-antwoord de lijst in een veld zoals `data` bevat, gebruik dan de [JSON-formatter](../json-formatter/) om alleen de array te vinden en te kopiëren.

Zo levert `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` twee rijen en drie kolommen op. Maya’s score blijft `0`. Leo’s ontbrekende score laat een lege cel achter. Een expliciete `null` verschijnt als tekst. Lange numerieke ID’s behouden alle cijfers.

## Hoe geneste velden kolommen worden

Als uitvouwen aanstaat, maakt `{"contact":{"city":"Oslo"}}` een kolom met de naam `contact.city`. Een letterlijke punt in een veldnaam krijgt een backslash, zodat de twee paden verschillend blijven. Zet uitvouwen uit om elk genest object als compacte JSON te behouden. Arrays blijven altijd in één cel.

## De tabel kopiëren of een pagina downloaden

Controleer het voorbeeld en kopieer het `<table>`-fragment naar de HTML-broncode van een rapport of blogbericht. Kolomkoppen gebruiken `<th scope="col">` zodat schermlezers ze aan gegevenscellen kunnen koppelen. De converter schrijft `A&B` als `A&amp;B`, behandelt tags als tekst en zet regeleinden om in `<br>`. De CSS van je site bepaalt het uiterlijk.

Download het zelfstandige HTML-bestand om het direct in een browser te openen. Gebruik voor een README [JSON naar Markdown-tabel](../json-to-markdown-table-converter/). Gebruik voor spreadsheetcellen [CSV naar HTML-tabel](../csv-to-html-table-converter/).

De conversie gebeurt lokaal. De limieten zijn 64 KiB UTF-8-invoer, 50 kolommen en 2.000 gegevenscellen inclusief lege cellen.

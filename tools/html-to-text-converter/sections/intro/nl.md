## HTML-tags verwijderen

Plak HTML-broncode uit een CMS, e-mailsjabloon of webpagina, of open een lokaal UTF-8-bestand met `.html` of `.htm`. De platte tekst wordt bijgewerkt tijdens het bewerken. Kopieer hem naar een notitie of formulier of download een UTF-8-TXT-bestand. Heb je een opgemaakte selectie van een webpagina gekopieerd, gebruik dan de [opgemaakte-tekstopschoner](/nl/tools/rich-text-cleaner/).

De converter verwijdert tags en decodeert tekenreferenties. Zo wordt `<p>A &amp; <strong>B</strong></p>` omgezet in **A & B**. Alinea’s blijven gescheiden, `<br>` begint een nieuwe regel en lijsten behouden opsommingstekens of nummers. Tabs scheiden cellen in eenvoudige tabellen. Een `<pre>`-blok behoudt spaties en regeleinden.

## Linkadressen behouden

Standaard wordt `<a href="/map">Map</a>` omgezet in **Map**. Schakel **Link-URL’s opnemen** in voor `Map (/map)`. Relatieve adressen blijven relatief. Afbeeldingen leveren hun alternatieve tekst als die beschikbaar is. Gebruik de [HTML-naar-Markdown-converter](/nl/tools/html-to-markdown-converter/) om koppen en nadruk als opmaak te behouden.

## Waarom kan de tekst afwijken van de webpagina?

De browser verwerkt de bron lokaal zonder de pagina weer te geven, scripts uit te voeren of gekoppelde bronnen op te vragen. Scripts, stijlen, documentmetadata en elementen met het attribuut `hidden` worden overgeslagen. CSS-regels worden niet geëvalueerd, zodat tekst die door een stylesheet is verborgen kan verschijnen. Inhoud die later door JavaScript wordt geladen kan ontbreken. Behandel het resultaat als platte tekst, want een gecodeerd voorbeeld als `&lt;b&gt;` wordt een letterlijke `<b>`.

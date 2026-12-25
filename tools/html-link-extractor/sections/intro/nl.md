## Links uit HTML halen

Plak de broncode van een artikel, navigatiemenu of e-mailsjabloon, of open een UTF-8 HTML-bestand van maximaal 2 MiB. De tool toont links in documentvolgorde, inclusief duplicaten. De opmaak wordt lokaal gelezen zonder afbeeldingen te laden, scripts uit te voeren of links te openen.

Gebruik **URL’s kopiëren** voor één bestemming per regel. Kies **CSV downloaden** om bestemmingen, linkteksten en `rel`-waarden samen in een spreadsheet te bekijken. Met herhaalde links kun je labels voor dezelfde bestemming vergelijken.

## Relatieve links omzetten naar volledige URL’s

Plak bijvoorbeeld deze link en voer `https://example.org/docs/start` in als URL van de oorspronkelijke pagina.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

De bestemming is `https://example.org/prices`, de linktekst is `Pricing` en de relatie is `nofollow`. Als de eerste `<base href>` in de HTML geldig is, heeft die voorrang. Zonder basisadres blijven relatieve links relatief.

## Welke links worden meegenomen?

De tool leest niet-lege `href`-waarden van `<a>` en `<area>`. Weblinks, fragmenten, e-mail- en telefoonlinks worden meegenomen. Andere schema’s zoals `javascript:` en `data:` worden overgeslagen. Afbeeldingslinks kunnen alternatieve tekst gebruiken. Labels komen uit de bron en kunnen verschillen van de weergegeven pagina.

Links die alleen door scripts worden gemaakt ontbreken in statische HTML. Gebruik voor platte tekst of Markdown [URL’s uit tekst halen](/nl/tools/url-extractor/). Gebruik voor de omliggende alinea’s [HTML naar tekst converteren](/nl/tools/html-to-text-converter/).

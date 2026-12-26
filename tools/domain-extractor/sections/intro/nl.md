## Domeinen uit een kolom met URL’s halen

Plak één webadres per regel vanuit een spreadsheet, bladwijzerlijst of rapport. De tool verwijdert het protocol, de inloggegevens, poort, het pad, de query en het fragment. De eerste vermelding van elk domein blijft behouden in de oorspronkelijke volgorde. Kopieer de resultaten naar een nieuwe kolom of download een tekstbestand.

Zo leveren `https://shop.example.co.uk/cart?id=42` en `www.example.co.uk` één resultaat op: `example.co.uk`. Als je subdomeinen behoudt, krijg je twee hostnamen: `shop.example.co.uk` en `www.example.co.uk`. Schakel het verwijderen van duplicaten uit om herhaalde vermeldingen te behouden.

## Wat telt als domein?

Het standaardresultaat is het registreerbare domein, ook wel rootdomein genoemd. Dit bestaat uit het publieke suffix en het label direct links daarvan. Als je alleen de laatste twee delen van een hostnaam neemt, krijg je `co.uk` voor alle sites onder dat suffix.

De meegeleverde Public Suffix List bevat ook privésuffixen. Zo blijven `alice.github.io` en `bob.github.io` afzonderlijke sites. De uitvoer bestaat uit kleine letters. Internationale namen gebruiken ASCII-[Punycode](/nl/tools/unicode-punycode-converter/): `bücher.de` wordt `xn--bcher-kva.de`.

## Waarom zijn er minder resultaten dan invoerregels?

De tool accepteert HTTP- en HTTPS-links, adressen die beginnen met `//` en losse hostnamen met een optioneel pad. Lege regels, e-mailadressen, IP-adressen, ongeldige hostnamen, suffixen zonder sitenaam en suffixen die ontbreken in de meegeleverde lijst worden overgeslagen. Overgeslagen regels laten geen plaatsaanduiding achter, ook niet als duplicaten behouden blijven. De verwerking vindt plaats in je browser en controleert niet of een website bestaat.

Voor links in alinea’s kun je eerst [URL’s uit tekst halen](/nl/tools/url-extractor/). Gebruik voor de broncode van een pagina de [HTML-linkextractor](/nl/tools/html-link-extractor/).

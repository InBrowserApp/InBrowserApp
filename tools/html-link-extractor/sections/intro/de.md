## Links aus HTML extrahieren

Füge den Quelltext eines Artikels, Navigationsmenüs oder einer E-Mail-Vorlage ein oder öffne eine UTF-8-HTML-Datei bis 2 MiB. Das Werkzeug listet Links einschließlich Duplikaten in Dokumentreihenfolge auf. Es liest das Markup lokal, ohne Bilder zu laden, Skripte auszuführen oder Links zu öffnen.

Mit **URLs kopieren** erhältst du ein Ziel pro Zeile. Wähle **CSV herunterladen**, um Ziele, Linktexte und `rel`-Werte gemeinsam in einer Tabelle zu prüfen. Wiederholte Links zeigen unterschiedliche Beschriftungen desselben Ziels.

## Relative Links in vollständige URLs umwandeln

Füge zum Beispiel diesen Link ein und gib `https://example.org/docs/start` als URL der Originalseite ein.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Das Ziel ist `https://example.org/prices`, der Linktext `Pricing` und die Beziehung `nofollow`. Ist das erste `<base href>` im HTML gültig, hat es Vorrang. Ohne Basisadresse bleiben relative Links relativ.

## Welche Links werden erfasst?

Das Werkzeug liest nicht leere `href`-Werte von `<a>` und `<area>`. Es erfasst Weblinks, Fragmente, E-Mail- und Telefonlinks. Andere Schemata wie `javascript:` und `data:` werden übersprungen. Bildlinks können Alternativtext verwenden. Beschriftungen stammen aus dem Quelltext und können von der dargestellten Seite abweichen.

Nur durch Skripte erzeugte Links fehlen im statischen HTML. Für Klartext oder Markdown verwende [URLs aus Text extrahieren](/de/tools/url-extractor/). Um die umgebenden Absätze zu lesen, verwende [HTML in Text umwandeln](/de/tools/html-to-text-converter/).

## XPath-Ausdrücke an XML testen

Füge XML ein oder öffne eine UTF-8-Datei. Gib einen XPath-Ausdruck ein und wähle **XPath auswerten**. Teste deinen Selektor mit der XPath-1.0-Auswertung des Browsers, bevor du ihn in eine Integration, einen Test oder ein Skript übernimmst. Eingabe und Ergebnis bleiben in deinem Browser.

## Das Ergebnis lesen und verwenden

XPath kann Knoten auswählen oder eine Zeichenkette, eine Zahl oder einen booleschen Wert zurückgeben. Passende Elemente erscheinen als XML. Bei Attributen und Textknoten siehst du den jeweiligen Wert. Lade das Beispiel und nutze `//ns:book/@id` für die Buch-IDs oder `count(//ns:book)` zum Zählen der Bücher. Kopiere das Ergebnis, um es anderswo zu verwenden.

## XML mit Namensräumen abfragen

Verwende die am XML-Wurzelelement deklarierten Präfixe oder füge eigene unter **Namensraumzuordnungen** hinzu. Mit `b=urn:books` kannst du beispielsweise `//b:book` abfragen. Deklariert das Wurzelelement einen Standardnamensraum, vergibt der Tester ein freies Präfix wie `ns` und zeigt es beim Ergebnis an. Verwende es in den Elementnamen, auch wenn im ursprünglichen XML kein Präfix steht.

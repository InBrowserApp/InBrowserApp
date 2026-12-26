## Domains aus einer URL-Spalte extrahieren

Füge pro Zeile eine Webadresse aus einer Tabelle, Lesezeichenliste oder einem Bericht ein. Das Tool entfernt Protokoll, Anmeldedaten, Port, Pfad, Query und Fragment. Es behält das erste Vorkommen jeder Domain in der ursprünglichen Reihenfolge. Kopiere das Ergebnis in eine neue Spalte oder lade es als Textdatei herunter.

Beispielsweise ergeben `https://shop.example.co.uk/cart?id=42` und `www.example.co.uk` ein Ergebnis: `example.co.uk`. Wenn du Subdomains behältst, erhältst du stattdessen zwei Hostnamen: `shop.example.co.uk` und `www.example.co.uk`. Deaktiviere das Entfernen von Duplikaten, um wiederholte Treffer zu behalten.

## Was zählt als Domain?

Standardmäßig wird die registrierbare Domain ausgegeben, manchmal auch Root-Domain genannt. Sie umfasst das öffentliche Suffix und das unmittelbar links davon stehende Label. Würde man nur die letzten beiden Teile eines Hostnamens nehmen, wäre das Ergebnis für alle Websites unter dieser Endung `co.uk`.

Die enthaltene Public Suffix List umfasst auch private Suffixe. So bleiben `alice.github.io` und `bob.github.io` getrennte Websites. Die Ausgabe erfolgt in Kleinbuchstaben. Internationale Namen werden als ASCII-[Punycode](/de/tools/unicode-punycode-converter/) ausgegeben: `bücher.de` wird zu `xn--bcher-kva.de`.

## Warum gibt es weniger Ergebnisse als Eingabezeilen?

Das Tool akzeptiert HTTP- und HTTPS-Links, Adressen mit `//` am Anfang und reine Hostnamen mit optionalem Pfad. Leere Zeilen, E-Mail- und IP-Adressen, ungültige Hostnamen, Suffixe ohne Websitenamen und nicht in der enthaltenen Liste aufgeführte Suffixe werden übersprungen. Für übersprungene Zeilen erscheint kein Platzhalter, auch wenn Duplikate nicht entfernt werden. Die Verarbeitung findet im Browser statt; es wird nicht geprüft, ob eine Website existiert.

Für Links in Fließtext kannst du zuerst [URLs aus Text extrahieren](/de/tools/url-extractor/). Für Seitenquelltext nutze den [HTML-Link-Extraktor](/de/tools/html-link-extractor/).

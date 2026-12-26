## Hyperlinks aus einem Word-Dokument extrahieren

Wähle eine unverschlüsselte `.docx`-Datei bis 32 MiB. Suche nach Domain, Ausdruck oder Dokumentteil. Kopiere ein Ziel, alle passenden Ziele zeilenweise oder lade passende Zeilen als CSV herunter. Das Original bleibt unverändert.

Ein Vertrag kann beispielsweise **Bedingungen anzeigen** zeigen, während das tatsächliche Ziel `https://example.org/terms` ist. Suche nach `example.org`, um vor der Veröffentlichung alle Verweise zu prüfen. Wiederholte Links bleiben getrennt, damit jede Stelle auffindbar ist.

## Einen Link in Word finden

Der Dokumentteil ist der interne Dateiname. Der Haupttext liegt meist in `word/document.xml`. Eine Kopfzeile wie `word/header1.xml` wird einmal gelesen, auch wenn sie auf mehreren Seiten erscheint. Absatznummern beginnen in jedem Teil bei 1 und zählen leere Absätze und Tabellenzellen mit. Sie beschreiben die gespeicherte Struktur, keine gedruckten Seitenzahlen.

## Welche Links werden erfasst?

Der Extraktor liest Standard-Word-Hyperlinks im Haupttext, in Tabellen, Kopf- und Fußzeilen sowie Fuß- und Endnoten. Ein Ziel wie `#Appendix` verweist auf eine Textmarke im selben Dokument. E-Mail-Links behalten `mailto:`, relative Pfade bleiben relativ.

Klartext-URLs, Feldfunktionen, direkt an Bilder oder Formen gebundene Links und gelöschter Text sind ausgeschlossen. Für sichtbare Webadressen füge den Text in den [URL-Extraktor](/de/tools/url-extractor/) ein. Für Anmerkungen nutze den [Word-Kommentarextraktor](/de/tools/word-comment-extractor/).

Der Browser besucht oder prüft Ziele nicht. Prüfe sie vor der Nutzung. Der CSV-Export kann Apostrophe ergänzen, um die Ausführung von Tabellenformeln zu verhindern. Kopiere ein Ziel direkt, um den Originaltext zu behalten.

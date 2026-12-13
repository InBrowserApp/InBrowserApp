## PDF in Markdown umwandeln

Öffne eine PDF-Datei mit auswählbarem Text. Der Konverter liest die Seiten auf deinem Gerät und zeigt den Markdown-Quelltext. Prüfe Überschriften und Listen und kopiere das Ergebnis in deine Notizen oder lade eine UTF-8-Datei `.md` herunter. Im [Markdown-Vorschauprogramm](../markdown-previewer/) kannst du die Formatierung prüfen.

## Seitenverweise in Notizen behalten

Aktiviere Seitenzahlen, um vor jeder Seite Kommentare wie `<!-- page: 3 -->` einzufügen. Sie helfen, ein Zitat im Original zu finden, und bleiben in den meisten gerenderten Markdown-Ansichten verborgen. Schalte die Option für fortlaufende Notizen aus. Dies ändert die Vorschau, den Text in der Zwischenablage und die heruntergeladene Datei.

## Welche PDFs eignen sich am besten?

Einspaltige Berichte, Handouts und Artikel mit Textebene funktionieren am besten. Der Konverter schätzt Überschriften anhand der Schriftgröße, verbindet umgebrochene Zeilen und erkennt einfache Aufzählungen und nummerierte Listen. Er maskiert Markdown-Satzzeichen im Quelltext, damit wörtliche Klammern und Sternchen lesbar bleiben.

Spalten können sich vermischen, Tabellenzellen zusammenlaufen und Kopf- oder Fußzeilen wiederholt erscheinen. Prüfe dies anhand des Originals. Für bearbeitbare Zeilen und Spalten probiere [PDF-Tabellen extrahieren](../extract-pdf-tables/). Bilder, Diagramme, eingebettete Dateien und visuelle Formatierung werden ausgelassen.

## Was tun, wenn eine Seite fehlt?

Ein Scan kann nur ein Bild enthalten. Seiten ohne extrahierbaren Fließtext werden gekennzeichnet. Füge zuerst mit [PDF-OCR](../pdf-ocr/) eine durchsuchbare Ebene hinzu und öffne das entstandene PDF hier. Für reinen Text ohne Markdown-Syntax verwende den [PDF-Textextraktor](../pdf-text-extractor/).

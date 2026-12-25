## Links aus einem PDF extrahieren

Wähle ein PDF, um Webadressen hinter anklickbarem Text und Bildern zu sehen. Suche nach einer Domain oder einem Teil des Pfads, um die Liste einzugrenzen. Kopiere eine URL, alle Treffer mit einer Adresse pro Zeile oder lade URLs und Seitenzahlen als CSV herunter. Kopieren und Export umfassen auch Treffer außerhalb der sichtbaren Zeilen.

Ein Bericht könnte etwa die Wörter „Studie lesen“ auf Seite 2 und 7 mit `https://example.org/study` verlinken. Das Werkzeug listet die Adresse einmal mit beiden Seitenzahlen. Seiten werden ab 1 in Dateireihenfolge einschließlich Deckblatt gezählt. Gedruckte Seitenzahlen können abweichen.

## Welche Links erscheinen?

Das Werkzeug liest HTTP- und HTTPS-Ziele aus PDF-Linkannotationen. Der PDF-Reader kann Adressen normalisieren, etwa durch einen abschließenden Schrägstrich bei einer Domain. Unterschiedliche Abfragezeichenfolgen und Fragmente wie `#results` bleiben getrennt. Interne Seitensprünge, Lesezeichen, E-Mail-Links und Telefonnummern sind ausgeschlossen.

Manche Anzeigeprogramme machen gedruckte Adressen automatisch anklickbar. Enthält das PDF nur Text, nutze [PDF-Textextraktion](../pdf-text-extractor/) und anschließend [URLs aus Text extrahieren](../url-extractor/). Ein Scan ohne Textebene benötigt möglicherweise zuerst [PDF-OCR](../pdf-ocr/).

## Ziele vor dem Teilen prüfen

Vergleiche Adressen mit den sichtbaren Beschriftungen, bevor du eine Broschüre veröffentlichst oder einen Bericht versendest. Das PDF bleibt im Browser. Das Werkzeug zeigt Links als Text, ohne sie zu öffnen oder ihre Funktion zu prüfen. Prüfe unbekannte Domains und entferne private Zugriffstoken aus geteilten Listen.

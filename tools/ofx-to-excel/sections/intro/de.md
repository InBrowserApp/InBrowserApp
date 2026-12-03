## OFX oder QFX in Excel umwandeln

Laden Sie einen OFX- oder Quicken-QFX-Auszug von Ihrer Bank oder Ihrem Kreditkartenanbieter herunter und öffnen Sie ihn hier. Prüfen Sie in der Vorschau Buchungsdaten, Beschreibungen, Beträge mit Vorzeichen und Währungen. Wählen Sie **Excel herunterladen** für eine filterbare .xlsx-Arbeitsmappe oder **CSV herunterladen** für eine UTF-8-Textdatei zum Import in eine Buchhaltungsanwendung.

Der Konverter liest OFX 1.x und 2.x sowie QFX-Dateien mit demselben Auszugsformat. Er liest gebuchte Bank- und Kreditkartenumsätze und behält die ursprüngliche Reihenfolge bei. Enthält eine Datei Auszüge mehrerer Konten, helfen die Spalten für Konto, Bank und Filiale, die Umsätze auseinanderzuhalten.

## Inhalt der Tabelle

Jeder Umsatz erhält eine Zeile. Der Export enthält, soweit vorhanden, das von der Bank angegebene Buchungsdatum, Beschreibung, Betrag, Währung, Konto, Bank- und Filial-ID, Konto- und Umsatzart, Notiz und Transaktions-ID. Beträge behalten ihr ursprüngliches Vorzeichen; Währungen werden nicht umgerechnet. Ein Auszugssaldo ist kein laufender Saldo und wird nicht in die Umsatztabelle aufgenommen.

In der Excel-Arbeitsmappe können Sie über die Kopfzeile filtern, Datumswerte sortieren und Beträge summieren. Behandeln Sie Konto- und Transaktions-IDs beim CSV-Import in Excel als Text, damit führende Nullen erhalten bleiben. Prüfen Sie Zeilen mit fehlendem Datum oder Betrag vor dem Abgleich anhand des Originalauszugs.

## Kontoauszüge lokal verarbeiten

Der Konverter liest Ihre Datei in Ihrem Browser. Er verbindet sich weder mit Ihrer Bank noch lädt er den Auszug hoch. Sie können zuerst den Musterauszug verwenden, um das Ausgabeformat zu prüfen. Für den umgekehrten Weg nutzen Sie den zugehörigen Konverter von CSV oder Excel nach OFX.

## MT940-Kontoauszüge in Excel öffnen

Wähle einen SWIFT-MT940-Kontoauszug im Textformat. Häufige Dateiendungen sind `.sta`, `.mt940` und `.txt`. Prüfe die Vorschau und lade die CSV-Datei herunter. Die Umwandlung erfolgt im Browser. Wähle nach Möglichkeit UTF-8. Falls die Datei kein gültiges UTF-8 enthält, versucht das Tool Windows-1252. Vergleiche Namen und Sonderzeichen mit dem Original.

Importiere die CSV-Datei in Excel mit UTF-8 und Komma als Trennzeichen. Wähle für Konten, Datumsangaben und Referenzen das Format **Text**, damit führende Nullen erhalten bleiben. Die Beträge enthalten einen Dezimalpunkt. Filtere vor dem Summieren nach Konto und Währung.

## Was bedeuten die Buchungszeilen?

Jedes Feld `:61:` ergibt eine Zeile. Aus einer Belastung von `D12,50` wird **-12.50**, aus einer Gutschrift von `C25,00` wird **25.00**. Das Storno einer Belastung (`RD`) ist positiv, das Storno einer Gutschrift (`RC`) negativ. Anfangs- und Schlusssalden zählen nicht als Buchungen.

- `:25:` kennzeichnet das Konto. Die Währung stammt aus dem Anfangssaldo.
- Das Wertstellungsdatum bleibt im Format **YYMMDD**, das optionale Buchungsdatum im Format **MMDD**. Das Jahrhundert ist nicht angegeben.
- Die CSV-Datei enthält den Geschäftsvorfallcode, Referenzen und den Verwendungszweck aus `:86:`. Bankspezifische Codes bleiben als Text erhalten. Ein vorangestellter Apostroph schützt vor der Ausführung möglicher Tabellenformeln.

## Welche Dateien eignen sich?

Nutze vollständige Auszüge mit Anfangssaldo (`:60F:` oder `:60M:`) und Schlusssaldo (`:62F:` oder `:62M:`). Die Grenze liegt bei 8 MiB und 50.000 Buchungen. Das Tool gleicht keine Salden ab und verarbeitet keine untertägigen MT942-Umsatzmeldungen. Bewahre den Originalauszug zum Abgleich auf.

Für XML-Kontoauszüge nach ISO 20022 verwende [CAMT.053 in CSV umwandeln](/de/tools/camt-to-csv-converter/). Eine Excel-Arbeitsmappe erstellst du mit [CSV in XLSX umwandeln](/de/tools/csv-to-xlsx-converter/).

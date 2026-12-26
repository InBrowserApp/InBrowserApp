## Wie öffne ich eine QIF-Datei in Excel?

Wähle eine Datei im Quicken Interchange Format oder probiere den Beispielauszug. Prüfe Datum, Zahlungsempfänger und Betrag und lade die CSV herunter. Die Umwandlung läuft im Browser, ohne Anmeldung bei deiner Bank.

Wähle in Excel **Daten → Aus Text/CSV**, UTF-8 und das Komma als Trennzeichen. Importiere unklare Datumsangaben als Text. So kann `03/04/2025` den 4. März oder den 3. April bezeichnen. Verwende bei Beträgen die Dezimal- und Tausendertrennzeichen des Auszugs. Beim direkten Öffnen kann Excel die Werte anders interpretieren.

## Wie erscheinen Splitbuchungen in der CSV?

In QIF beendet `^` einen Datensatz. D steht für das Datum, P für den Zahlungsempfänger und T für den Gesamtbetrag. Ein Einkauf über **−45,00**, aufgeteilt in −30,00 für Lebensmittel und −15,00 für Haushaltswaren, erscheint in einer einzigen Zeile. Die Spalte mit den Splitdetails enthält die einzelnen Kategorien, Notizen und Beträge in einer Zelle. Summierst du die Betragsspalte, zählt der Einkauf nur einmal.

## Konten und Dateigrenzen

Unterstützt werden Bank-, Bargeld-, Kreditkarten-, Vermögens- und Verbindlichkeitskonten. Kontonamen bleiben erhalten, sofern vorhanden. Listen wie der Kategorienkatalog werden übersprungen. Exportiere Wertpapiergeschäfte getrennt. Bewahre die Originaldatei auf, da die Tabelle keine vollständige Quicken-Sicherung ist.

Die Grenze liegt bei 8 MiB und 50.000 Buchungen. UTF-8 funktioniert mit und ohne Byte Order Mark (BOM), UTF-16 mit BOM. Scheitert UTF-8, prüfe die Vorschau in Windows-1252 auf Sonderzeichen. Formelähnlicher Text kann ein vorangestelltes Apostroph erhalten. Nutze für andere Kontoauszüge [OFX und QFX zu Excel](../ofx-to-excel/) oder ändere die Spalten im [CSV-Editor](../csv-editor/).

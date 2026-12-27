## Einen Kontoauszug in QIF umwandeln

Öffne einen CSV- oder TSV-Export für ein Konto und eine Währung. Steht ein Titel über der Tabelle, wähle die Zeile mit den Spaltennamen. Ordne Datum, Zahlungsempfänger und Betrag zu. Bei getrennten Soll- und Habenspalten ordne Ausgaben den Geldausgängen und Einzahlungen den Geldeingängen zu.

Vergleiche die Summen mit dem Kontoauszug. Ein Einkauf sollte negativ, eine Einzahlung positiv sein. Gibt die Bank Karteneinkäufe positiv an, kehre die Vorzeichen der einzelnen Betragsspalte um. Wähle bei `1,234` das Dezimaltrennzeichen ausdrücklich und prüfe, ob die Vorschau den ganzzahligen Wert 1234 oder den Dezimalwert 1.234 zeigt.

## Eingabe- und Ausgabedatum getrennt wählen

In einer CSV mit Tag zuerst bedeutet `03/04/2026` den 3. April. Bei QIF-Ausgabe mit Monat zuerst wird daraus `D04/03/2026`. Wähle dieselbe Datumsreihenfolge im Zielprogramm und prüfe den ersten Datensatz vor dem vollständigen Import.

Bei einer Zahlung über 48.25 gibt `T-48.25` den Betrag mit Vorzeichen an. Die Zeilen `P`, `M` und `L` enthalten Zahlungsempfänger, Buchungstext und Kategorie. Jede Buchung endet mit `^`. Zeilenumbrüche in Feldern werden zu Leerzeichen. Ein Doppelpunkt kann Kategorie und Unterkategorie trennen, etwa `Food:Groceries`.

## Was kann ich importieren?

Der Download ist eine UTF-8-Datei im Quicken Interchange Format für ein Bank-, Kreditkarten- oder Bargeldkonto. Wähle in deinem Programm das passende Zielkonto und die passende Währung. Die Unterstützung hängt von Programm und Version ab. Prüfe auf Duplikate, bevor du denselben Zeitraum erneut importierst.

Erlaubt sind bis zu 50.000 Datenzeilen und 8 MiB. Jede Zeile entspricht einer Buchung. Wertpapiergeschäfte, Umbuchungen zwischen Konten und aufgeteilte Kategorien unterstützt dieser Konverter nicht. Korrigiere Zeilen im [CSV-Editor](/de/tools/csv-editor/). Benötigt das Programm Kontodaten und einen Währungscode, nutze [CSV zu OFX](/de/tools/csv-to-ofx-converter/). Eine vorhandene QIF-Datei kannst du mit [QIF zu CSV](/de/tools/qif-to-csv-converter/) ansehen.

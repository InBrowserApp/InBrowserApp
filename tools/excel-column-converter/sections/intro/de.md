## Excel-Spaltenbuchstaben und -nummern umrechnen

Gib eine Spaltenbezeichnung wie `AA`, eine Nummer wie `27` oder einen Zellbezug wie `$AA$12` ein. Alle drei bezeichnen dieselbe Spalte. Füge mehrere Einträge ein, um sie der Reihe nach umzurechnen. Kopiere das gewünschte Ergebnis, um einen Wert pro Zeile in eine Tabelle einzufügen.

Beispielsweise ergibt `Z AA 52 $BC$7` die Buchstaben **Z, AA, AZ, BC** und die Spaltennummern **26, 27, 52, 55**. Der Umrechner behält Duplikate und ignoriert bei der Berechnung der Spalte die Zeile. Verwende einzelne Bezüge ohne Blattnamen oder Bereiche.

## Warum folgt AA auf Z?

Excel weist A bis Z die Werte 1 bis 26 zu. Jede Stelle links ist 26-mal so viel wert. Zum Beispiel: `BC = 2 × 26 + 3 = 55`. Um eine Nummer zurückzurechnen, ziehe vor der Restberechnung modulo 26 eins ab. So steht der Rest null für A.

Moderne Excel-Arbeitsblätter reichen von **A bis XFD** (1 bis 16384) und haben bis zu 1048576 Zeilen. In Excel gibt `=SPALTE(BC7)` den Wert 55 zurück.

## Spaltennummern und nullbasierte Indizes

Excel zählt die erste Spalte als 1. Viele Programmiersprachen zählen das erste Element eines Arrays als 0; daher entspricht BC dem Index 54 in einer bei A beginnenden Zeile. Beginnt eine Auswahl später, ziehe stattdessen deren erste Spaltennummer ab.

Mit dem [Excel-Betrachter](/tools/xlsx-viewer/) kannst du eine Arbeitsmappe prüfen und mit dem [CSV-Editor](/tools/csv-editor/) die Feldreihenfolge in einer Datendatei ansehen.

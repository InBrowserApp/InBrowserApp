## Doppelte Zeilen aus einer CSV entfernen

Füge einen Tabellenbereich ein oder öffne eine UTF-8-Datei. Prüfe das Trennzeichen in der Vorschau, besonders bei Dezimalkommas. Ändere die automatische Erkennung, wenn die Spalten falsch aussehen. Deaktiviere **Erste Zeile ist eine Kopfzeile**, wenn der erste Datensatz Daten enthält. Leerzeilen werden übersprungen; Zeilenumbrüche in Anführungszeichen gehören zum Feld.

**Ganze Zeile** vergleicht alle Felder. Für wiederholte Bestellungen oder Kontakte wähle **Ausgewählte Spalten** und eine Bestellnummer oder E-Mail-Adresse. Mehrere Spalten bilden einen kombinierten Schlüssel, etwa Bestellnummer und Artikelcode. Ist eines der ausgewählten Felder leer, bleibt die Zeile separat erhalten, damit unabhängige Datensätze nicht zusammengeführt werden.

## Welchen Datensatz behalten?

Angenommen, die Zeilen lauten `A7,Tee,2`, `B8,Kaffee,1` und `A7,Tee,5`. Als ganze Zeilen sind alle verschieden. Ein Vergleich der ersten Spalte mit Behalten des letzten Treffers ergibt `B8,Kaffee,1` gefolgt von `A7,Tee,5`. Die Ansicht der entfernten Zeilen enthält `A7,Tee,2`. „Letzter“ bezieht sich auf die Eingabereihenfolge; prüfe sie vor Aktualisierungen.

Der Vergleich ist exakt. Groß- und Kleinschreibung, Leerzeichen und führende Nullen zählen. `007` und `7` bleiben verschieden. Korrigiere uneinheitliche Einträge vor dem Vergleich im [CSV-Editor](/de/tools/csv-editor/).

## Prüfen und exportieren

Wechsle zwischen behaltenen und entfernten Zeilen, um jeweils die ersten zehn zu sehen. Kopieren und Herunterladen exportieren alle Zeilen der aktiven Auswahl in Quellreihenfolge mit demselben Trennzeichen und optionaler Kopfzeile. Die Anführungszeichen können sich ändern. Formelähnlicher Text bleibt erhalten; importiere unbekannte Dateien daher als Text in ein Tabellenprogramm.

Die Verarbeitung bleibt in diesem Browser. Das Limit beträgt 256 KiB UTF-8-Text, 100 Spalten und 50.000 Zellen einschließlich Kopfzeile. Um mehrere Exporte zusammen zu bereinigen, [führe die CSV-Dateien zusammen](/de/tools/merge-csv-files/).

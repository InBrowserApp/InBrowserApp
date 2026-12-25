## CSV-Trennzeichen ändern, ohne Zellen aufzuteilen

Füge eine Tabelle ein oder öffne eine CSV-, TSV- oder Textdatei. Prüfe das Trennzeichen der Eingabe und die Spaltenzahl. Enthält die Datei Dezimalkommas oder verschiedene Satzzeichen, wähle das Trennzeichen selbst aus. Die automatische Erkennung kann besonders bei einer einzelnen Zeile oder Spalte danebenliegen. Bei TSV-Dateien geht der Konverter von Tabulatoren aus, sofern die Datei kein anderes Trennzeichen vorgibt und du keines auswählst.

Wähle für die Ausgabe das Trennzeichen, das dein Zielprogramm erwartet. Mit der Einstellung **Automatisch** wird eine kommagetrennte CSV-Datei in TSV umgewandelt. Sind die Felder durch Tabulatoren, Semikolons oder senkrechte Striche getrennt, verwendet die Ausgabe Kommas. Kopiere den umgewandelten Text oder lade die Datei herunter. Die Verarbeitung erfolgt lokal in deinem Browser.

## Semikolons in einem Excel-Export durch Kommas ersetzen

Je nach Regionseinstellung verwendet Excel ein Komma als Dezimalzeichen und ein Semikolon als Feldtrennzeichen. Aus der Zeile `001;"Lee, Sam";12,50` wird in einer kommagetrennten CSV-Datei zum Beispiel `001,"Lee, Sam","12,50"`. Name und Preis bleiben jeweils in einer Zelle. Wenn du alle Kommas oder Semikolons von Hand ersetzt, kannst du dabei die Werte verändern.

Der Konverter behält die erste Zeile, leere Felder, Leerzeilen und Zeilenumbrüche in Feldern mit Anführungszeichen bei. Gehört ein doppeltes Anführungszeichen zum Inhalt eines solchen Feldes, schreibt der Konverter es zweimal. Auch Felder mit anderen gängigen Trennzeichen oder mit Leerzeichen am Anfang oder Ende kann er in Anführungszeichen setzen. Zahlen, Datumsangaben und Formeln bleiben bei der Umwandlung als Text erhalten.

## Was du vor dem Import prüfen solltest

Heruntergeladene Dateien sind in UTF-8 kodiert. Eine Excel-Angabe wie `sep=;` am Dateianfang legt das Trennzeichen der Eingabe fest und entfällt im Ergebnis. Verwende für die Eingabe UTF-8 oder eine UTF-16-Datei mit Byte Order Mark (BOM). Auch bei der Ausgabe mit Tabulatoren setzt der Konverter Felder nach den CSV-Regeln in Anführungszeichen. Prüfe, ob dein Importprogramm solche Felder unterstützt.

Tabellenkalkulationen können beim Öffnen von Textdateien führende Nullen entfernen oder Formeln auswerten. Importiere Kennungen als Text und prüfe Werte aus unbekannten Quellen, bevor du sie in einer Tabellenkalkulation öffnest. Einzelne Zellen bearbeitest du im [CSV-Editor](/de/tools/csv-editor/). Eine Excel-Arbeitsmappe erstellst du mit dem [CSV/TSV-zu-XLSX-Konverter](/de/tools/csv-to-xlsx-converter/). Für eine einzelne Liste nutze [Kommagetrennte Listen umwandeln](/de/tools/comma-separated-list-converter/).

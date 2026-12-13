## Ein Arbeitsblatt in ein übertragbares Format exportieren

Öffnen Sie eine lokale .xlsx-, .xlsm-, .xltx-, .xltm- oder .numbers-Datei oder ziehen Sie sie in den Exporter. Wählen Sie ein Arbeitsblatt anhand seines ursprünglichen Namens aus, einschließlich ausgeblendeter Arbeitsblätter, und wählen Sie CSV, TSV, JSON oder Markdown. Sehen Sie die Ausgabe an, kopieren Sie sie oder laden Sie eine UTF-8-Datei herunter, die nach Arbeitsmappe und Arbeitsblatt benannt ist. Wenn Sie die Datei ersetzen oder schließen, werden laufende Vorgänge abgebrochen und bisherige Downloads entfernt. Der XLSX-Betrachter bietet für das aktuelle Blatt ebenfalls die Aktion „Arbeitsblatt exportieren“.

Der Standardzellbereich ist das kleinste Rechteck, das gespeicherte Werte oder Formeln enthält. Leere Zellen und Zeilen innerhalb dieses Rechtecks bleiben in der Ausgabe erhalten. Sie können einen anderen Bereich eingeben, etwa A1:D20, und „Bereich anwenden“ wählen. Ein leeres Blatt erzeugt eine leere Textdatei oder ein leeres JSON-Array, sofern Sie keinen Bereich ausdrücklich auswählen.

## Apple Numbers in CSV umwandeln

Öffnen Sie ein unverschlüsseltes `.numbers`-Archiv aus Numbers 3 oder neuer. Jede Tabelle erscheint separat mit ihrem Blatt- und Tabellennamen. Ein Blatt Budget mit den Tabellen Income und Expenses ergibt beispielsweise zwei CSV-Dateien, wenn Sie alle Tabellen als ZIP herunterladen. Um eine Tabelle zu kopieren, wählen Sie sie in der Liste und lassen CSV ausgewählt. Sie können auch einen kleineren Bereich wie `A1:D20` eingeben.

Formatierte Datumswerte enthalten die Uhrzeit. Zeitdauern werden in Tagen ausgedrückt, sodass 12 Stunden 0,5 entsprechen. Formeln verwenden gespeicherte Ergebnisse. CSV enthält weder das ursprüngliche Layout noch Diagramme oder Formatierungen. Um mehrere Tabellen in einer Arbeitsmappe zu behalten, verwenden Sie den [Numbers-zu-Excel-Konverter](../numbers-to-xlsx-converter/).

## Alle Excel-Blätter als CSV in einem ZIP exportieren

Öffnen Sie eine Arbeitsmappe mit mehreren Arbeitsblättern und wählen Sie **Alle Blätter als CSV herunterladen (ZIP)**. Das ZIP enthält eine CSV-Datei pro Arbeitsblatt, benannt nach dem Blattregister. Eine Arbeitsmappe mit den Registern January und February erzeugt zum Beispiel `January.csv` und `February.csv` in einem Download. Zeichen, die in Dateinamen nicht zulässig sind, werden ersetzt; bei gleichen Namen wird eine Nummer angehängt.

Das Archiv enthält auch ausgeblendete und leere Arbeitsblätter. Jede CSV-Datei verwendet den Standarddatenbereich ihres Arbeitsblatts, formatierte Zellwerte und UTF-8-Text. Um nur einen Teil eines Blatts zu exportieren oder ein anderes Format bzw. einen anderen Wertemodus zu wählen, verwenden Sie die Steuerelemente für einzelne Arbeitsblätter.

## Darstellung von Werten und Kopfzeilen wählen

Formatierter Text folgt unterstützten Zahlenformaten und erhält angezeigte Datumsangaben und Zahlenformate mit führenden Nullen, soweit verfügbar. Gebietsschemaabhängige Formate können von Excel abweichen. Gespeicherte Werte behalten Zahlen und boolesche Werte bei; Datumsangaben bleiben Seriennummern der Arbeitsmappe, ohne eine Zeitzone zu erhalten. Textzellen behalten ihren Text in beiden Modi. Formeln verwenden ihre gespeicherten Ergebnisse ohne Neuberechnung. Ein fehlendes gespeichertes Ergebnis wird zu einer leeren Zelle, mit einem Hinweis in der Oberfläche. Tabellenfehler bleiben lesbare Zeichenfolgen wie #DIV/0!.

CSV und TSV setzen Felder mit Trennzeichen, Anführungszeichen oder Zeilenumbrüchen in Anführungszeichen. JSON ist ein Array aus Zeilen-Arrays: Die erste Zeile bleibt Teil der Daten, doppelte oder leere Kopfzeilen werden nicht zu Objektschlüsseln, und leere Zellen verwenden null. Markdown kann die erste Zeile als Kopfzeile behandeln oder über allen Datenzeilen eine leere Kopfzeile hinzufügen. Markdown-Satzzeichen, HTML, senkrechte Striche und Zeilenumbrüche in Zellen werden maskiert oder sicher dargestellt. Importieren Sie Spalten als Text, wenn Kennungen wie `00123` oder Zeichenfolgen mit `=` am Anfang erhalten bleiben sollen. Downloads verwenden UTF-8 ohne Byte-Reihenfolge-Markierung; wählen Sie beim Import in eine andere Anwendung UTF-8.

## Lokale Verarbeitung und Kompatibilität

Ihre Arbeitsmappe bleibt in diesem Browser und wird vom Tool weder hochgeladen noch gespeichert. Makros, Skripte und externe Datenverbindungen werden weder ausgeführt noch aktualisiert. Ausgeblendete Zeilen und Spalten innerhalb des ausgewählten Bereichs werden einbezogen. Verbundene Zellen werden nicht in wiederholte Werte aufgeteilt. Diagramme, Bilder, Kommentare und die Formatierung der Arbeitsmappe gehören nicht zu diesen Textformaten.

Bei verschlüsselten, beschädigten oder nicht unterstützten Arbeitsmappen erscheint eine eindeutige Fehlermeldung. Ein großer Export kann den verfügbaren Arbeitsspeicher des Browsers überschreiten. Es werden gespeicherte Daten exportiert; die Arbeitsmappe wird nicht bearbeitet, und es wird nicht garantiert, dass eine andere Tabellenkalkulation reine Textfelder auf dieselbe Weise interpretiert.

## Nachverfolgte Änderungen aus Word nach Excel exportieren

Wählen Sie eine Word-Datei (`.docx`), die noch nachverfolgte Änderungen enthält. Suchen Sie nach einem Namen, einer Formulierung oder einer Änderungsart. Mit **Liste kopieren** übernehmen Sie die Treffer als unformatierten Text. **CSV herunterladen** speichert alle Treffer, auch die noch nicht eingeblendeten Zeilen. In Excel können Sie die CSV-Datei nach Autor oder Datum sortieren. Ihr Dokument bleibt unverändert auf diesem Gerät.

Wird in einem Vertrag **30 Tage** durch **45 Tage** ersetzt, kann Word die Löschung von „30 Tage“ und die Einfügung von „45 Tage“ getrennt speichern. Suchen Sie nach **Tage**, um beide Einträge zu sehen. Auch bei verschobenem Text kann es je einen Eintrag für die ursprüngliche und die neue Position geben.

## So lesen Sie die Änderungsliste

Jede Zeile steht für ein nachverfolgtes Textstück. Word kann eine einzelne Änderung auf mehrere Textstücke verteilen. Autor und Datum werden aus der Datei übernommen und können fehlen. Der Dokumentteil entspricht dem internen Dateinamen, etwa `word/document.xml`. Die Absatzzählung beginnt in jedem Teil bei eins und umfasst leere Absätze und Absätze in Tabellenzellen. Sie ist unabhängig von Seitenzahlen und Listennummern.

Das Werkzeug liest Haupttext, Kopf- und Fußzeilen sowie Fuß- und Endnoten. Formatierungen, strukturelle Änderungen wie gelöschte Tabellenzeilen und Kommentare bleiben unberücksichtigt. Auch bei einer leeren Liste kann die Datei daher Änderungen enthalten. Für schriftliche Anmerkungen können Sie die [Word-Kommentare extrahieren](/de/tools/word-comment-extractor/).

## Lassen sich angenommene Änderungen wiederherstellen?

Wenn Sie eine Änderung annehmen oder ablehnen und speichern, entfernt Word normalerweise den zugehörigen Eintrag. Haben Sie beide Fassungen, können Sie die [Word-Dokumente vergleichen](/de/tools/compare-word-documents/). Um eine separate Kopie zur Weitergabe vorzubereiten, können Sie das [Word-Dokument bereinigen](/de/tools/word-document-cleaner/).

CSV-Felder, die eine Tabellenkalkulation als Formel auswerten könnte, erhalten gegebenenfalls einen schützenden Apostroph. Prüfen Sie den Export vor der Weitergabe auf gelöschten Text und Namen der Bearbeitenden.

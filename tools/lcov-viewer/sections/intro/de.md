## Einen Bericht aus lcov.info lesen

Öffne die LCOV-Textdatei aus einem lokalen Testlauf oder aus den Artefakten deiner CI-Pipeline. JavaScript-Projekte mit Istanbul speichern sie zum Beispiel unter `coverage/lcov.info`. Der Browser wertet den Bericht aus, ohne Quelldateien abzurufen. Suche nach einem Pfad oder blende vollständig abgedeckte Dateien aus. Kopiere die Zeilennummern in einen Review-Kommentar und öffne den passenden Stand im Editor.

## Wann gilt eine Zeile als abgedeckt?

Mit `SF:` beginnt der Abschnitt einer Quelldatei. In `DA:5,0` steht zuerst die Zeilennummer, dann die Anzahl der Ausführungen. Zeile 5 wurde also nie ausgeführt. Ab einer Ausführung zählt eine Zeile genau einmal, auch bei Tausenden von Durchläufen. Die Angabe `5-6, 9` bezeichnet Lücken in den Zeilen 5, 6 und 9.

Im Beispiel sind in drei Dateien 3 von 6, 3 von 4 und 2 von 2 Zeilen abgedeckt. Insgesamt ergibt das 8 ÷ 12 ≈ 66,67 %. Jede gemeldete Zeile zählt gleich viel. Der Mittelwert der drei Prozentangaben wäre mit 75 % zu hoch.

## Warum weicht das Ergebnis von der CI ab?

Es zählen nur Zeilen mit einem `DA:`-Eintrag. Dateien ohne diese Einträge entfallen. Bei gleichem Pfad und gleicher Zeilennummer genügt ein Treffer in einem beliebigen Test. Verschiedene Schreibweisen eines Pfads zählen getrennt. Verwende denselben Quellcode-Stand. Bei abweichenden Versionen oder Prüfsummen bricht die Berechnung ab.

Die Ansicht schließt Funktions- und Zweigabdeckung aus. Eine ausgeführte Zeile beweist weder, dass jede Bedingung geprüft wurde, noch dass die Tests bestanden wurden. Fehlgeschlagene und übersprungene Tests findest du im [JUnit-XML-Viewer](/de/tools/junit-xml-viewer/).

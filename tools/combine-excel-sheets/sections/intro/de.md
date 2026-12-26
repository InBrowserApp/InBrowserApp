## So führen Sie Excel-Arbeitsblätter zusammen

Öffnen Sie eine XLSX-Arbeitsmappe und wählen Sie die anzufügenden Blätter. Prüfen Sie die Zeilenzahlen und den ersten Datensatz jedes ausgewählten Blatts. Aktivieren Sie bei Bedarf die Namen der Quellblätter, um jede Zeile zurückzuverfolgen, und laden Sie die zusammengeführte Arbeitsmappe herunter.

Die Zeilen folgen der ursprünglichen Blattreihenfolge. Doppelte Datensätze bleiben erhalten. Um zuerst separate Dateien zusammenzuführen, verwenden Sie [Excel-Dateien zusammenführen](../merge-excel-files/). Um eine Arbeitsmappe in einzelne Dateien aufzuteilen, nutzen Sie den [Excel-Arbeitsmappen-Teiler](../excel-workbook-splitter/).

## Was passiert bei unterschiedlichen Spalten?

Die erste nicht leere Zeile jedes Blatts liefert die Überschriften. Hat Januar `ID, Item, Units` und Februar `Item, ID, Region`, enthält das Ergebnis `ID, Item, Units, Region`. Die IDs aus Februar stehen unter denen aus Januar; fehlende Felder bleiben leer. Die optionale Spalte `source_sheet` nennt das ursprüngliche Blatt. Ein Suffix verhindert Namenskonflikte.

Verwenden Sie eine Tabelle pro Blatt mit eindeutigen Textüberschriften. Führende und nachfolgende Leerzeichen werden ignoriert, aber `SKU` und `sku` sind unterschiedliche Spalten. Entfernen Sie Titelzeilen, heben Sie Zellverbindungen auf und benennen Sie unbenannte Spalten. Leere Zeilen werden übersprungen. Wählen Sie Übersichtsblätter ab, damit Summen nicht als Datensätze übernommen werden.

## Was enthält der Download?

Die neue XLSX-Datei enthält Werte und Zahlenformate. Formeln werden durch ihre zuletzt gespeicherten Ergebnisse ersetzt. Berechnen und speichern Sie die Datei zuerst in Excel, falls Ergebnisse fehlen oder veraltet sind. Diagramme, Formatvorlagen, Kommentare und Links werden nicht übernommen.

Ausgeblendete Blätter werden ausgeschlossen. **Ausgeblendete Zeilen und Spalten ausgewählter Blätter werden sichtbar.** Prüfen Sie das Ergebnis vor dem Teilen. Die Arbeitsmappe wird lokal im Browser verarbeitet.

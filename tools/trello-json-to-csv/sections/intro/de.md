## Trello-Board nach CSV exportieren

Öffne das Board-Menü in Trello, wähle **Drucken, exportieren und teilen** und exportiere JSON. Speichere die Datei und öffne sie hier. Prüfe die Vorschau und lade CSV herunter. Bei einem Workspace-ZIP entpacke zuerst die JSON-Datei eines Boards.

Die [Trello-Exportanleitung](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) erklärt, dass Board-Mitglieder JSON exportieren können. Trellos integrierter CSV-Export erfordert einen Premium-Workspace. Dieser Konverter liest die Datei lokal ohne Verbindung zu deinem Konto.

## Was jede Zeile enthält

Jede Zeile entspricht einer Karte in Dateireihenfolge. Eine Karte in der Liste Review, die Ana und Sam zugewiesen ist, bleibt beispielsweise eine Zeile. Die Mitgliedsnamen stehen durch Semikolons getrennt in einer Zelle. Listen und Mitglieder werden anhand ihrer IDs zugeordnet. Eine nicht zugeordnete ID bleibt sichtbar. Unbenannte Labels verwenden, wenn vorhanden, ihre Farbe.

Die CSV verwendet englische Spaltennamen. Sie enthält Beschreibungen, Karten-IDs, Links, Start- und Fälligkeitsdaten, Erledigungsstatus und letzte Aktivität. Daten behalten ihre ursprüngliche Zeitzone. Archivierte Karten sind enthalten. Filtere `Card archived` und `List archived` getrennt, um archivierte Karten und Karten in archivierten Listen auszuschließen.

## Vor dem Teilen der Tabelle

Karten ohne verwendbaren Namen werden übersprungen. Kommentare, Anhänge, benutzerdefinierte Felder und Checklistenpunkte fehlen. Die CSV dient Berichten und kann das Board nicht wiederherstellen. Text, der als Tabellenformel gelesen werden könnte, erhält ein führendes Apostroph.

Prüfe private Beschreibungen und Mitgliedsnamen im [CSV-Editor](../csv-editor/) oder [entferne vertrauliche Spalten](../csv-column-redactor/) vor dem Teilen. Für eine Excel-Arbeitsmappe [wandle CSV in XLSX um](../csv-to-xlsx-converter/).

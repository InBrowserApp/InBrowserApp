## Slack-Channels in einer Tabelle zusammenführen

Öffne die ZIP-Datei deines Slack-Exports, um tägliche JSON-Dateien wie `general/2024-01-01.json` zusammenzuführen. Der Ordner bezeichnet die Unterhaltung. Bei Direktnachrichten kann der Ordnername eine ID sein. Nur im Export enthaltene Unterhaltungen sind verfügbar.

Du kannst tägliche JSON-Dateien auch gemeinsam auswählen. Füge `users.json` oder `org_users.json` aus demselben Workspace hinzu, um Absendernamen nachzuschlagen. Ohne Ordner verwendet die Spalte „Channel“ die Channel-ID der Nachricht, falls vorhanden, sonst bleibt sie leer. Ohne passendes Profil prüfe die Absender-ID.

## Antworten in einem Thread finden

Jede Zeile entspricht einer Nachricht. Filtere nach Channel und vergleiche `thread_ts` einer Antwort mit `ts` der übergeordneten Nachricht. Eine Antwort mit `thread_ts` von `1704067200.000100` gehört beispielsweise zur Nachricht mit diesem Zeitstempel im selben Channel. Importiere beide Spalten in Excel als Text, um alle Ziffern zu erhalten. Die lesbare Zeitspalte verwendet UTC.

Die CSV behält exportierten Text einschließlich Slack-Erwähnungscodes und vorhandene Dateinamen. Bot-Beiträge und Dateifreigaben sind enthalten. Verwaltungsereignisse, Bearbeitungs- und Löschdatensätze, nicht unterstützte Untertypen und fehlerhafte Einträge werden als ausgelassen gezählt. Komplexe Layouts und Reaktionen werden nicht rekonstruiert. Zeilen folgen der Dateireihenfolge. Überlappende Dateien können Nachrichten wiederholen.

## Vor dem Teilen der CSV

Die Konvertierung läuft lokal. Links und Anhänge werden nicht geöffnet. Die UTF-8-CSV stellt möglichen Tabellenformeln einen Apostroph voran. Prüfe den Nachrichtentext auf private Angaben und entferne Kennungen mit dem [CSV-Spaltenredaktor](../csv-column-redactor/). Für andere JSON-Strukturen nutze den [JSON-zu-CSV-Konverter](../json-to-csv-converter/).

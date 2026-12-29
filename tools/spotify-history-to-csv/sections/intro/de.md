## Spotify-Hörverlauf nach Excel exportieren

Fordere deine Daten in den Datenschutzeinstellungen deines Spotify-Kontos an. Die Kontodaten enthalten den jüngsten Streamingverlauf. Für ältere Wiedergaben fordere den erweiterten Streamingverlauf an. Öffne die heruntergeladene ZIP-Datei hier oder wähle die JSON-Dateien des Verlaufs gemeinsam aus. Suche nach Namen wie `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` und `Streaming_History_Audio_2023-2024_0.json`.

Lade die CSV-Datei herunter und öffne sie in Excel oder Google Tabellen. Falls alles in einer Spalte erscheint, importiere sie als UTF-8 mit Komma als Trennzeichen. Jede Wiedergabe erhält eine eigene Zeile, auch Wiederholungen und Wiedergaben mit null Millisekunden. Verwende jeweils nur einen Export, um doppelte Zählungen bei überlappenden Downloads zu vermeiden.

## Was bedeutet eine Zeile?

Der Zeitstempel gibt das Ende der Wiedergabe in UTC an, beim Standardexport auf die Minute genau. Die Dauer beschreibt die tatsächlich gehörte Zeit. Bei `90000` Millisekunden sind das 90 Sekunden, unabhängig von der Titellänge. Für einen Vergleich nach Künstler filterst du die Spalte `type` auf `track`, um Podcasts auszuschließen. Gruppiere in einer Pivot-Tabelle nach `artist_or_show`, summiere `ms_played` und teile die Summe durch `3600000`, um Stunden zu erhalten.

## Leere Felder und Datenschutz

Fehlt eine Angabe oder ist ihr Format ungültig, bleibt die Zelle leer. Datensätze ohne gültige Endzeit oder ohne nicht negative ganze Millisekundenzahl werden übersprungen. Die CSV lässt Konto-, IP-Adress-, Geräte- und Standortfelder aus. Sie zeigt dennoch Hörgewohnheiten; prüfe sie daher vor dem Teilen. Ein Apostroph schützt Text, den eine Tabellenkalkulation als Formel interpretieren könnte.

Für Ranglisten und monatliche Summen nutze [Spotify Hörstatistiken](../spotify-listening-stats/). Um eine Excel-Arbeitsmappe zu speichern, nutze [CSV/TSV-zu-XLSX-Konverter](../csv-to-xlsx-converter/).

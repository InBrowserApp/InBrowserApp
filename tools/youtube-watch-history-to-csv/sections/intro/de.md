## YouTube-Wiedergabeverlauf nach Excel exportieren

Wähle in Google Takeout YouTube und YouTube Music und schließe den Verlauf ein. Wähle JSON für leichter sortierbare Zeitstempel. Lade das Archiv herunter und entpacke es. Wähle im Verlaufsordner `watch-history.json` oder `watch-history.html`. Der Dateiname kann übersetzt sein. Verwende den Wiedergabeverlauf, nicht den Suchverlauf.

Prüfe die Vorschau und lade die CSV herunter. Importiere sie in Excel als UTF-8 mit Komma als Trennzeichen. Stelle ID- und Zeitspalten auf Text, um die Originalwerte zu erhalten. Für eine Excel-Arbeitsmappe nutze [CSV in XLSX](../csv-to-xlsx-converter/).

## Was stellt eine Zeile dar?

Jeder Eintrag mit erkanntem YouTube-Videolink erhält eine Zeile in Dateireihenfolge. Ein dreimal angesehenes Video ergibt drei Zeilen. Gruppiere nach `video_id`, um wiederholte Aufrufe zu zählen, oder nach `channel`, um häufige Kanäle zu sehen. Ein Verlaufseintrag verrät nicht die Wiedergabedauer.

- `watched_at` behält die exportierte Zeit. JSON enthält meist einen UTC-Zeitstempel. HTML kann lokales Datum und Zeitzone anzeigen.
- `video` behält den verlinkten Titel in HTML oder den aufgezeichneten Aktivitätstext in JSON, der ein Wort wie „Angesehen“ enthalten kann. `video_url` erhält den Link.
- `channel` und `channel_url` bleiben bei fehlenden Angaben leer. Einträge ohne nutzbaren Videolink, darunter manche entfernte Videos, werden übersprungen.

## Vor dem Teilen der CSV

Der Konverter läuft lokal und öffnet keine Links. Er setzt möglichen Tabellenformeln einen Apostroph voran (`video_id = '-abcdefghij`). Titel und Links können dennoch private Interessen verraten. Prüfe die Datei vor dem Teilen im [CSV-Editor](../csv-editor/).

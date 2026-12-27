## So erhältst du deinen Spotify Hörverlauf

Öffne in deinem Spotify Konto die Datenschutzeinstellungen und fordere einen Download deiner Daten an. Die Kontodaten enthalten den aktuellen Streaming-Verlauf. Wähle den erweiterten Streaming-Verlauf für ältere Jahre. Öffne das ZIP hier, sobald der Download bereitsteht, oder wähle die Musik-JSON-Dateien gemeinsam aus. Typische Dateinamen sind `StreamingHistory_music_0.json` und `Streaming_History_Audio_2023-2024_0.json`.

Verwende jeweils nur einen Export. Überlappende Downloads können dieselbe Wiedergabe doppelt zählen. Die Dateien können IP-Adressen und Geräteinformationen enthalten. Dieses Tool liest sie in deinem Browser, ohne eine Verbindung zu deinem Konto herzustellen.

## Entdecke dein Hörverhalten nach Jahr

Wähle ein Jahr, um Monatssummen sowie bis zu zehn Künstler und zehn Titel nach Hörzeit zu sehen. Wähle alle Jahre, um Jahressummen zu vergleichen. Kopiere eine Zusammenfassung des gewählten Zeitraums, um sie außerhalb des Browsers zu speichern.

Die Zeit stammt aus `msPlayed` oder `ms_played`. Ein Song, der zunächst 90 und später 30 Sekunden läuft, ergibt zwei Wiedergaben und zwei Minuten. Titel werden nach Künstler und Titel gruppiert. Aufnahmen mit denselben Angaben erscheinen daher gemeinsam.

## Warum die Summen von Spotify Wrapped abweichen können

Jede Wiedergabe mit positiver Dauer zählt, auch ein nach wenigen Sekunden übersprungener Titel. Die gesamte Dauer wird dem Monat zugeordnet, in dem die Wiedergabe nach UTC endete. Ein Song, der kurz nach Mitternacht am 1. Januar UTC endet, zählt zum neuen Jahr. Wrapped kann einen anderen Berichtszeitraum und andere Zählregeln verwenden.

Der Bericht schließt Podcastfolgen, Hörbücher und Einträge ohne gültiges Datum, positive Dauer, Künstler oder Titel aus. Für eine Tabelle mit einzelnen Zeilen öffne eine Verlaufsdatei im [JSON-zu-CSV-Konverter](../json-to-csv-converter/). Eine gespeicherte Playlist kannst du mit dem [M3U-zu-CSV-Konverter](../m3u-to-csv-converter/) untersuchen.

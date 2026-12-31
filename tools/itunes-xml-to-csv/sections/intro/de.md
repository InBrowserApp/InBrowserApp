## Mediathek oder Playlist als XML exportieren

Wähle auf dem Mac in der App „Musik“ **Ablage → Mediathek → Mediathek exportieren**. Für eine einzelne Playlist markierst du sie zuerst, wählst **Ablage → Mediathek → Playlist exportieren** und stellst als Format XML ein. Du kannst auch eine ältere Sicherung namens iTunes Music Library.xml öffnen. Eine iTunes-Datenbank im Format .itl oder ein .musiclibrary-Paket musst du zuerst als XML exportieren.

Wähle die XML-Datei aus, prüfe die Titel in der Vorschau und lade die CSV-Datei herunter. Du brauchst weder eine Anmeldung noch die Audiodateien. Für eine Playlist im Format M3U oder M3U8 nutze den [M3U-zu-CSV-Konverter](../m3u-to-csv-converter/).

## Warum kann sich die Zeilenzahl ändern?

Bei „Alle Titel der XML-Datei“ erhält jeder Eintrag im Verzeichnis Tracks eine Zeile in der Reihenfolge der XML-Datei. Bei einer Playlist bestimmt die Reihenfolge der Titel-IDs die Ausgabe. So ergeben die IDs 42, 7 und 42 drei Zeilen, obwohl es nur zwei verschiedene Titel sind. Verweise auf fehlende Titel werden gezählt und übersprungen. Bei intelligenten Playlists übernimmt der Konverter die im Export gespeicherten Einträge, ohne die Regeln erneut auszuwerten.

## CSV-Datei in Excel öffnen

Sortiere nach Wiedergaben, um häufig gehörte Titel zu finden, oder nach dem Datum des Hinzufügens, um Neuzugänge zu sehen. Bei einem leeren Feld fehlte der Wert im Export. Eine Bewertung von 80 auf der Skala von 0–100 entspricht vier von fünf Sternen. Die Dauer ist in Millisekunden angegeben. 180000 entspricht also drei Minuten.

Importiere die CSV-Datei mit UTF-8 und Kommas als Trennzeichen. Wähle für IDs das Textformat. Ein vorangestellter Apostroph schützt Zellen, die wie Formeln aussehen. Lokale Dateipfade entfallen, aber dein Hörverlauf kann persönliche Informationen enthalten. Prüfe die Datei vor dem Teilen oder [wandle die CSV-Datei in eine Excel-Arbeitsmappe um](../csv-to-xlsx-converter/).

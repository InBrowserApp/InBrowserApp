## Ein FLAC- oder WAV-Album mit einer CUE-Datei aufteilen

1. Wähle die Audiodatei mit dem gesamten Album und die passende `.cue`-Datei aus oder ziehe sie auf das Tool. Du kannst beide Dateien zusammen oder nacheinander hinzufügen.
2. Prüfe in der Titelliste die Titelnamen, Startzeiten und die jeweilige Dauer. Falls die Zeiten unplausibel sind, ersetze die CUE-Datei durch die Datei, die zum Album gehört.
3. Wähle **In Titel aufteilen**. Lade die gewünschten Titel einzeln herunter oder speichere mit **Alle als ZIP herunterladen** das gesamte Album.

Aus einem FLAC-Album entstehen FLAC-Dateien, aus einem PCM-WAV-Album WAV-Dateien. Das Tool unterstützt Audio mit 16 oder 24 Bit. Abtastwerte, Abtastrate und Kanäle bleiben erhalten. Die Dateinamen enthalten die Titelnummer und den Titelnamen. Soweit vorhanden, werden Titelname, Interpret, Album und Titelnummer auch in den Metadaten gespeichert. Die Dateien werden auf deinem Gerät verarbeitet.

## Wie die CUE-Datei die Schnittpunkte vorgibt

Eine CUE-Datei ist eine Textdatei, die alle Titel einer einzelnen Audiodatei auflistet. Eine `INDEX 01`-Zeile gibt den Titelbeginn in Minuten, Sekunden und CD-Frames an. `03:12:37` steht zum Beispiel für 3 Minuten, 12 Sekunden und 37/75 einer Sekunde. Das Tool schneidet an diesen Positionen auf den Abtastwert genau.

Audio zwischen einem mit `INDEX 00` markierten Vorlauf und dem nächsten `INDEX 01` bleibt beim vorherigen Titel. Audio vor dem ersten Titelbeginn bleibt in Titel 1. So bleibt die gesamte Aufnahme erhalten. Wenn deine CUE-Datei auf mehrere Audiodateien verweist, verwende eine passende CUE-Datei für die einzelne Albumdatei, die du aufteilen möchtest.

## Warum werden manche Titelnamen fehlerhaft angezeigt?

Ältere CUE-Dateien können eine regional übliche Zeichenkodierung verwenden. Falls die Auswahl **Zeichenkodierung der CUE-Datei** erscheint, wähle vor dem Aufteilen die Kodierung, bei der die Titelnamen korrekt angezeigt werden. Du kannst die CUE-Datei auch in einem Texteditor als UTF-8 speichern und erneut öffnen.

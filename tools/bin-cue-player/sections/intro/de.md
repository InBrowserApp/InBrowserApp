## Ein BIN/CUE-CD-Abbild abspielen

1. Wähle die `.cue`-Datei und die passenden `.bin`-Dateien aus oder ziehe sie auf die Seite. Ist das Abbild auf mehrere BIN-Dateien aufgeteilt, wähle sie gemeinsam aus. Fehlende Dateien kannst du auf Aufforderung hinzufügen.
2. Wähle einen Titel in der Liste aus oder starte die Wiedergabe über die Audio-Steuerung beim ersten Titel. Über die Zeitleiste springst du an die gewünschte Stelle im Titel.
3. Mit **Andere CD öffnen** wechselst du zu einem anderen Abbild.

## Was sind BIN- und CUE-Dateien?

Die CUE-Datei gibt an, in welcher Datei die einzelnen Titel liegen und an welcher Stelle sie beginnen. In den BIN-Dateien stehen die eigentlichen CD-Sektoren. Wenn in der CUE-Datei beispielsweise `Album (Track 02).bin` steht, wähle diese Datei zusammen mit der CUE-Datei aus. Enthält die CUE-Datei Titelnamen und Interpreten, zeigt der Player diese Angaben in der Titelliste an. Andernfalls siehst du die ursprünglichen Titelnummern.

## Welche CD-Abbilder werden unterstützt?

Der Player unterstützt Audio-CD-Abbilder mit einer oder mehreren BIN-Dateien. Bei Mixed-Mode-CDs, etwa von älteren PC-Spielen mit CD-Audio-Soundtrack, zeigt er die Audiospuren an und überspringt die Datenspuren. Für CUE-Dateien mit komprimierter Musik brauchst du einen anderen Player. Das CUE-Sheet muss die Audiodateien als `BINARY` angeben (Little-Endian-PCM).

Ein gewöhnliches ISO-Abbild enthält meist eine Datenspur. Die Dateien darin kannst du mit dem ISO- und ISZ-Betrachter durchsuchen. Für Dateien in der Datenspur eines BIN/CUE-Abbilds gibt es den BIN- und CUE-Betrachter. Beide findest du bei den verwandten Tools.

## Wird meine Musik hochgeladen?

Die Wiedergabe läuft auf deinem Gerät. Der Player liest die CUE-Datei und verwendet zur Wiedergabe nur die Audiodaten des ausgewählten Titels. So muss er selbst bei großen BIN-Dateien nicht das gesamte CD-Abbild in den Arbeitsspeicher laden.

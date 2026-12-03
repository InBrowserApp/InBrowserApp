## Frames in SMPTE-Timecode umrechnen

Wähle dieselbe Bildrate und Zählweise wie in deiner Schnittsequenz. Gib unter **Frames in Timecode** eine Frame-Anzahl ein und kopiere den Timecode in einen Drehbericht, eine Untertitelliste oder eine Timeline-Markierung. Mit **Timecode in Frames** findest du die Frame-Nummer einer Timecode-Position. Du kannst die vier Felder mit Trennzeichen einfügen oder acht Ziffern direkt hintereinander eingeben.

Die Zählung beginnt bei Frame 0 am Anfang des Timecode-Tages. Die Ergebnisse decken einen Zyklus von 24 Stunden ab. Beginnt deine Timeline bei `01:00:00:00`, rechne Start und Ziel mit **Timecode in Frames** um. Ziehe dann die Frame-Anzahl des Starts vom Zielwert ab, um den Abstand zum Sequenzbeginn zu ermitteln. Bei 25 fps liegt `01:00:10:00` zum Beispiel 250 Frames nach `01:00:00:00`.

## Drop-Frame und Non-Drop-Frame bei 29,97 fps

Der SMPTE-Timecode kennzeichnet jeden Frame mit Stunden, Minuten, Sekunden und Frames. Non-Drop-Frame (NDF) zählt jede Nummer und setzt vor das Frame-Feld einen Doppelpunkt (`HH:MM:SS:FF`). Bei 29,97 fps arbeitet diese Zählung mit einer Basis von 30 Frames, weshalb der Timecode mit der Zeit hinter der verstrichenen Wiedergabezeit zurückbleibt.

Drop-Frame (DF) hält den Timecode näher an der Wiedergabezeit. Bei 29,97 fps überspringt die Zählung zu Beginn jeder Minute `;00` und `;01`, außer in den Minuten 00, 10, 20, 30, 40 und 50. Bei 59,94 fps überspringt sie an denselben Stellen `;00` bis `;03`. Alle Videobilder bleiben erhalten. Ein Semikolon vor dem Frame-Feld (`HH:MM:SS;FF`) kennzeichnet ein Drop-Frame-Ergebnis. [Apples Timecode-Dokumentation](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) erklärt die Zählregel.

## Rechenbeispiele

| Frame-Anzahl | Bildrate und Modus | SMPTE-Timecode |
| -----------: | ------------------ | -------------- |
|        1.799 | 29,97 fps DF       | `00:00:59;29`  |
|        1.800 | 29,97 fps DF       | `00:01:00;02`  |
|        1.800 | 29,97 fps NDF      | `00:01:00:00`  |
|       17.982 | 29,97 fps DF       | `00:10:00;00`  |
|        1.500 | 25 fps             | `00:01:00:00`  |

Übernimm Bildrate und Zählweise aus Premiere Pro, Final Cut Pro, DaVinci Resolve oder aus den Liefervorgaben. Bei 23,976 fps verwendet der Timecode pro nomineller Sekunde 24 Frame-Nummern. Ein Untertitel-Zeitstempel wie `00:01:00.500` gibt die verstrichene Zeit mit Millisekunden an. Prüfe deshalb das erwartete Format, bevor du einen Wert in einen Untertiteleditor einfügst.

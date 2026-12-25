## Welche Video-Bitrate passt zu einer Dateigrößengrenze?

Wähle **Video-Bitrate**, gib Dauer und Zieldateigröße ein und lege die gemeinsame Bitrate aller Audiospuren fest. Kopiere das Ergebnis in kbps in die Einstellung für die durchschnittliche Bitrate deines Encoders. Gib für stummes Video 0 für Audio ein.

Ein zehnminütiges Video dauert 600 Sekunden. Bei 150 MB stehen insgesamt 2000 kbps zur Verfügung. Mit 128 kbps Audio bleiben **1872 kbps** für Video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Der Rechner rundet die verfügbare Video-Bitrate auf ganze kbps ab. Ein Byte enthält acht Bits. Die Einheiten sind dezimal: 1 MB entspricht 8000 Kilobit, 1 GB entspricht 1000 MB und 1 Mbps entspricht 1000 kbps.

## Dateigröße vor der Aufnahme schätzen

Wähle **Dateigröße** und gib die durchschnittlichen Video- und Audio-Bitraten ein. Eine Stunde mit 8 Mbps Video und 128 kbps Audio ergibt geschätzt **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Verwende bei variabler Bitrate Durchschnittswerte. Spitzenbitrate oder Auflösung allein sagen die endgültige Größe nicht voraus. Container-Metadaten, Untertitel und Encoder-Abweichungen können die Grenze überschreiten. Lass etwas Spielraum und prüfe die fertige Datei.

Untersuche eine vorhandene Aufnahme mit [Medieninfo-Betrachter](/de/tools/media-info-viewer/). Um eine fertige Datei zu verkleinern, verwende [Video komprimieren](/de/tools/video-compressor/).

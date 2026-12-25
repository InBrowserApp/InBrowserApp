## Wie viel Speicherplatz benötigt eine Stunde Audio?

Eine Stunde Stereo-PCM mit 48 kHz und 24 Bit benötigt **1036,8 MB** für Audiodaten. Bei einer Gesamtbitrate von 128 kbps benötigt eine Stunde MP3 etwa **57,6 MB**. Wähle für die Planung **Aufnahmezeit** und gib den freien Speicherplatz des Aufnahmegeräts oder der Speicherkarte ein.

## Wie berechnet man die Größe einer WAV-Datei?

Multipliziere bei unkomprimiertem PCM die Abtastwerte pro Sekunde mit den gespeicherten Bits pro Abtastwert und der Kanalzahl. Multipliziere das Ergebnis mit der Dauer in Sekunden und teile durch acht, um Bits in Bytes umzurechnen.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` Bytes

Zähle alle aufgenommenen Kanäle. Vier Mono-Mikrofone und ein separater Stereo-Mix ergeben sechs Kanäle. Speichert das Gerät 24 gültige Bits in einem 32-Bit-Container, wähle 32. Prüfe die Kodierung einer vorhandenen Beispieldatei mit dem [Medieninformations-Viewer](/de/tools/media-info-viewer/).

## Wie lange kann ich aufnehmen?

Teile die verfügbaren Bytes durch die Bytes pro Sekunde. Ein dezimales GB entspricht 1000 MB, ein GiB dagegen 1024 MiB. Ein MiB enthält 1048576 Bytes. Bei 128 kbps reicht 1 GB für etwa **17 Stunden und 21 Minuten**, ohne zusätzlichen Speicherbedarf. Prüfe die Datei- und Aufnahmelimits des Geräts und lasse Platz für Metadaten.

Verwende für MP3, AAC oder Opus die Gesamtbitrate aller Kanäle. Bei variabler Bitrate hängt der Durchschnitt vom Audio ab. Auch FLAC variiert je nach Inhalt. Schätze die Größe anhand eines Durchschnittswerts aus einer ähnlichen Aufnahme.

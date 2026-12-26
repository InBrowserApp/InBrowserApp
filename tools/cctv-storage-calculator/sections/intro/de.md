## Wie viel Festplattenspeicher brauchen deine Kameras?

Verwende die mittlere Bitrate des tatsächlich vom NVR oder DVR aufgezeichneten Streams, einschließlich Audio, falls aktiviert. Auflösung und Bildrate allein sagen die Bitrate nicht voraus. Bei Kameras mit gleichem Zeitplan und unterschiedlichen Bitraten addiere die Werte und teile durch die Kameraanzahl.

Gib die gewünschte Aufbewahrungsdauer ein. Bei vorhandenem Rekorder gib den nach Formatierung, RAID und Reserven verfügbaren Videospeicher ein, um die Dauer bis zum Überschreiben älterer Clips zu sehen.

## Beispiel mit vier Kameras

Vier Kameras mit je 4 Mbps ergeben zusammen 16 Mbps. Teile durch acht, um Bit in Byte umzurechnen. Bei 2 MB pro Sekunde über 86.400 Sekunden benötigt ein Tag **172,8 GB**. Hier gelten dezimale Einheiten: 1 TB entspricht 1.000 GB.

`GB/Tag = Kameras × Mbps × Stunden × 3.600 ÷ 8.000`

Für 30 Tage Daueraufnahme sind **5,184 TB** vor Overhead nötig. Bei 6 TB nutzbarem Speicher ergeben 6.000 GB geteilt durch 172,8 GB pro Tag etwa **34,72 Tage**.

## Was ändert sich bei Bewegungsaufzeichnung?

Wenn Ereignisse ein Viertel des Tages umfassen, gib 6 Stunden ein. Dieselben Kameras benötigen in 30 Tagen 1,296 TB. Berücksichtige die Sekunden vor und nach jeder Auslösung. Prüfe mehrere ereignisreiche Tage: Bewegung, Bildrauschen bei Nacht und variable Bitraten können den Bedarf erhöhen.

Prüfe die Bitrate einer Probeaufnahme mit dem [Medieninfo-Betrachter](/de/tools/media-info-viewer/) oder schätze die Größe eines Clips mit dem [Video-Bitratenrechner](/de/tools/video-bitrate-calculator/).
